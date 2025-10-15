/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import express from 'express';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'; // for advanced permissions
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from '@aws-sdk/lib-dynamodb';
import { randomUUID } from 'crypto';
import multer from 'multer';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

const s3Client = new S3Client({ region: process.env.AWS_REGION });
const dynamoClient = new DynamoDBClient({ region: process.env.AWS_REGION });
const docClient = DynamoDBDocumentClient.from(dynamoClient);



// GET /api/resources - List all resources
router.get('/', async (req, res) => {
  try {
    const result = await docClient.send(new ScanCommand({
      TableName: process.env.TEACHER_RESOURCES_TABLE
    }));

    const resources = result.Items?.map(item => ({
      id: item.id,
      name: item.filename,
      downloadLink: `https://${process.env.TEACHER_RESOURCES_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${item.s3Key}`,
      lastAdded: item.uploadDate
    })) ?? [];

    res.json(resources);
  } catch (error) {
    console.error('Error fetching resources:', error);
    res.json([]); // Return empty array on error
  }
});

// POST /api/resources/upload - Upload file to S3 and save metadata
router.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }

    const fileId = randomUUID();
    const key = `resources/${fileId}-${req.file.originalname}`;

    // Upload to S3
    await s3Client.send(new PutObjectCommand({
      Bucket: process.env.TEACHER_RESOURCES_BUCKET,
      Key: key,
      Body: req.file.buffer,
      ContentType: req.file.mimetype
    }));

    // Generate download URL
    const downloadUrl = `https://${process.env.TEACHER_RESOURCES_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`;

    // Save metadata to DynamoDB
    await docClient.send(new PutCommand({
      TableName: process.env.TEACHER_RESOURCES_TABLE,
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
    console.error('Error uploading file:', error);
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

export default router;