/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import express from 'express';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, ScanCommand, PutCommand, GetCommand, UpdateCommand } from '@aws-sdk/lib-dynamodb';
import { randomUUID } from 'crypto';

const router = express.Router();
const dynamoClient = new DynamoDBClient({ region: process.env.AWS_REGION });
const docClient = DynamoDBDocumentClient.from(dynamoClient);

// GET /teacher/events - List all events
router.get('/', async (req, res) => {
  try {
    console.log('=== FETCHING EVENTS ===');
    console.log('Table name:', 'Events');
    console.log('AWS Region:', process.env.AWS_REGION);
    
    let allEvents: any[] = [];
    let lastEvaluatedKey: any = undefined;
    let pageCount = 0;

    do {
      pageCount++;
      console.log(`Starting page ${pageCount}`);
      const command = new ScanCommand({
        TableName: 'Events',
        ExclusiveStartKey: lastEvaluatedKey
      });

      const result = await docClient.send(command);
      console.log(`Page ${pageCount}: Found ${result.Items?.length || 0} items`);
      if (result.Items) {
        result.Items.forEach(item => {
          console.log(`  - ${item.ID} (${item.METADATA})`);
        });
      }
      allEvents = allEvents.concat(result.Items ?? []);
      lastEvaluatedKey = result.LastEvaluatedKey;
      console.log(`LastEvaluatedKey:`, lastEvaluatedKey ? 'EXISTS' : 'NULL');
    } while (lastEvaluatedKey);

    console.log(`=== TOTAL: ${allEvents.length} events found ===`);
    res.json(allEvents);
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// POST /teacher/events - Create new event
router.post('/', async (req, res) => {
  try {
    const { title, description, location, startDate, endDate } = req.body;
    
    if (!title || !startDate) {
      return res.status(400).json({ error: 'Title and start date are required' });
    }

    const eventId = randomUUID();
    const now = new Date().toISOString();

    const eventItem = {
      ID: `Event::${eventId}`,
      METADATA: 'Details',
      title,
      description: description || '',
      location: location || '',
      startDate,
      endDate: endDate || startDate,
      createdAt: now,
      updatedAt: now
    };

    await docClient.send(new PutCommand({
      TableName: 'Events',
      Item: eventItem
    }));

    res.status(201).json({
      id: eventId,
      ...eventItem
    });

  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// GET /teacher/events/:id - Get specific event
router.get('/:id', async (req, res) => {
  try {
    const eventId = req.params.id;
    const fullEventId = eventId.startsWith('Event::') ? eventId : `Event::${eventId}`;

    const command = new GetCommand({
      TableName: 'Events',
      Key: {
        ID: fullEventId,
        METADATA: 'Details'
      }
    });

    const result = await docClient.send(command);
    
    if (!result.Item) {
      return res.status(404).json({ error: 'Event not found' });
    }

    res.json(result.Item);
  } catch (error) {
    console.error('Error fetching event:', error);
    res.status(500).json({ error: 'Failed to fetch event' });
  }
});

// PUT /teacher/events/:id - Update event
router.put('/:id', async (req, res) => {
  try {
    const eventId = req.params.id;
    const fullEventId = eventId.startsWith('Event::') ? eventId : `Event::${eventId}`;
    const { title, description, location, startDate, endDate } = req.body;

    console.log('=== UPDATING EVENT ===');
    console.log('Original ID:', eventId);
    console.log('Full ID:', fullEventId);
    console.log('Update data:', { title, description, location, startDate, endDate });

    if (!title || !startDate) {
      return res.status(400).json({ error: 'Title and start date are required' });
    }

    const command = new UpdateCommand({
      TableName: 'Events',
      Key: {
        ID: fullEventId,
        METADATA: 'Details'
      },
      UpdateExpression: 'SET title = :title, description = :description, #loc = :location, startDate = :startDate, endDate = :endDate, updatedAt = :updatedAt',
      ExpressionAttributeNames: {
        '#loc': 'location'
      },
      ExpressionAttributeValues: {
        ':title': title,
        ':description': description || '',
        ':location': location || '',
        ':startDate': startDate,
        ':endDate': endDate || startDate,
        ':updatedAt': new Date().toISOString()
      },
      ReturnValues: 'ALL_NEW'
    });

    console.log('Sending update command...');
    const result = await docClient.send(command);
    console.log('Update result:', result.Attributes);
    res.json(result.Attributes);

  } catch (error) {
    console.error('Error updating event:', error);
    res.status(500).json({ error: 'Failed to update event' });
  }
});

export default router;