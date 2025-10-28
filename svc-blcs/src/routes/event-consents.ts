import express from 'express';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, ScanCommand, PutCommand, GetCommand, UpdateCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';
import { randomUUID } from 'crypto';

const router = express.Router();
const dynamoClient = new DynamoDBClient({ region: process.env.AWS_REGION });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

// GET /:eventId/my-consent - Get current user's consent for an event
router.get('/:eventId/my-consent', async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const fullEventId = eventId.startsWith('Event::') ? eventId : `Event::${eventId}`;
    // TODO: Get actual user ID from authentication token
    const userId = 'Teacher::current-user'; // Placeholder

    const command = new GetCommand({
      TableName: 'EventConsents',
      Key: {
        eventId: fullEventId,
        userId: userId
      }
    });

    const result = await docClient.send(command);
    const consent = result.Item;

    res.json(consent || { status: null });
  } catch (error) {
    console.error('Error fetching my consent:', error);
    res.status(500).json({ error: 'Failed to fetch consent' });
  }
});

// POST /:eventId/my-consent - Update current user's consent
router.post('/:eventId/my-consent', async (req, res) => {
  try {
    const eventId = req.params.eventId;
    const fullEventId = eventId.startsWith('Event::') ? eventId : `Event::${eventId}`;
    const { status } = req.body;
    // TODO: Get actual user ID from authentication token
    const userId = 'Teacher::current-user'; // Placeholder

    if (!status) {
      return res.status(400).json({ error: 'Status is required' });
    }

    const now = new Date().toISOString();

    const consentItem = {
      eventId: fullEventId,
      userId: userId,
      status,
      updatedAt: now
    };

    await docClient.send(new PutCommand({
      TableName: 'EventConsents',
      Item: consentItem
    }));

    res.json(consentItem);

  } catch (error) {
    console.error('Error updating consent:', error);
    res.status(500).json({ error: 'Failed to update consent' });
  }
});



export default router;