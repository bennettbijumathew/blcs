/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import express from 'express';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from '@aws-sdk/lib-dynamodb';
import { randomUUID } from 'crypto';
import multer from 'multer';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

const s3Client = new S3Client({ region: process.env.AWS_REGION });
const dynamoClient = new DynamoDBClient({ region: process.env.AWS_REGION });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

// GET /api/backlog - List all backlog items
router.get('/', async (req, res) => {
  try {
    const result = await docClient.send(new ScanCommand({
      TableName: process.env.ADMIN_BACKLOG_TABLE
    }));

    const backlogItems = result.Items?.map(item => ({
      id: item.id,
      name: item.filename,
      downloadLink: `https://${process.env.ADMIN_BACKLOG_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${item.s3Key}`,
      lastAdded: item.uploadDate
    })) ?? [];

    res.json(backlogItems);
  } catch (error) {
    console.error('Error fetching backlog:', error);
    res.json([]); // Return empty array on error
  }
});

// POST /api/backlog/upload - Upload file to S3 and save metadata
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const fileId = randomUUID();
    const key = `backlog/${fileId}-${req.file.originalname}`;

    // Upload to S3
    await s3Client.send(new PutObjectCommand({
      Bucket: process.env.ADMIN_BACKLOG_BUCKET,
      Key: key,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    }));

    // Generate download URL
    const downloadUrl = `https://${process.env.ADMIN_BACKLOG_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

    // Save metadata to DynamoDB
    await docClient.send(new PutCommand({
      TableName: process.env.ADMIN_BACKLOG_TABLE,
      Item: {
        id: fileId,
        filename: req.file.originalname,
        s3Key: key,
        downloadUrl: downloadUrl,
        uploadDate: new Date().toISOString(),
        fileSize: req.file.size,
        contentType: req.file.mimetype
      }
    }));

    res.json({
      id: fileId,
      name: req.file.originalname,
      downloadLink: downloadUrl,
      lastAdded: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error uploading backlog file:', error);
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

export default router;