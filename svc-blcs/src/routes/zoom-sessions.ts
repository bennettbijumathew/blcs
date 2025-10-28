import express from 'express';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, ScanCommand, PutCommand, GetCommand, UpdateCommand, DeleteCommand } from '@aws-sdk/lib-dynamodb';
import { randomUUID } from 'crypto';

const router = express.Router();
const dynamoClient = new DynamoDBClient({ region: process.env.AWS_REGION });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

// GET /teacher/zoom - List all zoom sessions
router.get('/', async (req, res) => {
  try {
    const command = new ScanCommand({
      TableName: 'ZoomSessions'
    });

    const result = await docClient.send(command);
    const sessions = result.Items ?? [];

    res.json(sessions);
  } catch (error) {
    console.error('Error fetching zoom sessions:', error);
    res.status(500).json({ error: 'Failed to fetch zoom sessions' });
  }
});

// POST /teacher/zoom - Create new zoom session
router.post('/', async (req, res) => {
  try {
    const { title, description, startDate, endDate, zoomLink, recordingLink, recurring } = req.body;
    
    if (!title || !startDate) {
      return res.status(400).json({ error: 'Title and start date are required' });
    }

    const sessionId = randomUUID();
    const now = new Date().toISOString();

    const sessionItem = {
      ID: `Session::${sessionId}`,
      METADATA: 'Details',
      title,
      description: description || '',
      startDate,
      endDate: endDate || startDate,
      zoomLink: zoomLink || '',
      recordingLink: recordingLink || '',
      recurring: recurring || 'one-time',
      createdAt: now,
      updatedAt: now
    };

    await docClient.send(new PutCommand({
      TableName: 'ZoomSessions',
      Item: sessionItem
    }));

    res.status(201).json({
      id: sessionId,
      ...sessionItem
    });

  } catch (error) {
    console.error('Error creating zoom session:', error);
    res.status(500).json({ error: 'Failed to create zoom session' });
  }
});

// GET /teacher/zoom/:id - Get specific zoom session
router.get('/:id', async (req, res) => {
  try {
    const sessionId = req.params.id;
    const fullSessionId = sessionId.startsWith('Session::') ? sessionId : `Session::${sessionId}`;

    const command = new GetCommand({
      TableName: 'ZoomSessions',
      Key: {
        ID: fullSessionId,
        METADATA: 'Details'
      }
    });

    const result = await docClient.send(command);
    
    if (!result.Item) {
      return res.status(404).json({ error: 'Zoom session not found' });
    }

    res.json(result.Item);
  } catch (error) {
    console.error('Error fetching zoom session:', error);
    res.status(500).json({ error: 'Failed to fetch zoom session' });
  }
});

// PUT /teacher/zoom/:id - Update zoom session
router.put('/:id', async (req, res) => {
  try {
    const sessionId = req.params.id;
    const fullSessionId = sessionId.startsWith('Session::') ? sessionId : `Session::${sessionId}`;
    const { title, description, startDate, endDate, zoomLink, recordingLink, recurring } = req.body;

    if (!title || !startDate) {
      return res.status(400).json({ error: 'Title and start date are required' });
    }

    const command = new UpdateCommand({
      TableName: 'ZoomSessions',
      Key: {
        ID: fullSessionId,
        METADATA: 'Details'
      },
      UpdateExpression: 'SET title = :title, description = :description, startDate = :startDate, endDate = :endDate, zoomLink = :zoomLink, recordingLink = :recordingLink, recurring = :recurring, updatedAt = :updatedAt',
      ExpressionAttributeValues: {
        ':title': title,
        ':description': description || '',
        ':startDate': startDate,
        ':endDate': endDate || startDate,
        ':zoomLink': zoomLink || '',
        ':recordingLink': recordingLink || '',
        ':recurring': recurring || 'one-time',
        ':updatedAt': new Date().toISOString()
      },
      ReturnValues: 'ALL_NEW'
    });

    const result = await docClient.send(command);
    res.json(result.Attributes);

  } catch (error) {
    console.error('Error updating zoom session:', error);
    res.status(500).json({ error: 'Failed to update zoom session' });
  }
});

// DELETE /teacher/zoom/:id - Delete zoom session
router.delete('/:id', async (req, res) => {
  try {
    const sessionId = req.params.id;
    const fullSessionId = sessionId.startsWith('Session::') ? sessionId : `Session::${sessionId}`;

    const command = new DeleteCommand({
      TableName: 'ZoomSessions',
      Key: {
        ID: fullSessionId,
        METADATA: 'Details'
      }
    });

    await docClient.send(command);
    res.json({ message: 'Zoom session deleted successfully' });

  } catch (error) {
    console.error('Error deleting zoom session:', error);
    res.status(500).json({ error: 'Failed to delete zoom session' });
  }
});

export default router;