import express from 'express';
import { DynamoDBClient, PutItemCommand } from '@aws-sdk/client-dynamodb';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();
const client = new DynamoDBClient({});

// POST /admin/timetable
router.post('/', async (req, res) => {
  try {
    const { classId, className, startTime, endTime, date, recurring } = req.body;

    const timetableEntry = {
      id: { S: uuidv4() },
      classId: { S: classId },
      className: { S: className },
      startTime: { S: startTime },
      endTime: { S: endTime },
      date: { S: date },
      recurring: { S: recurring },
      createdAt: { S: new Date().toISOString() }
    };

    await client.send(
      new PutItemCommand({
        TableName: 'Timetable',
        Item: timetableEntry,
      })
    );

    res.status(201).json({ 
      message: 'Timetable created successfully',
      id: timetableEntry.id.S 
    });
  } catch (error) {
    console.error('Error creating timetable:', error);
    res.status(500).json({ error: 'Failed to create timetable' });
  }
});

export default router;