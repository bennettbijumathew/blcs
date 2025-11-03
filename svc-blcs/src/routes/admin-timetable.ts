import express from 'express';
import { DynamoDBClient, PutItemCommand, ScanCommand } from '@aws-sdk/client-dynamodb';
import { v4 as uuidv4 } from 'uuid';
import multer from 'multer';

const router = express.Router();
const upload = multer();
const client = new DynamoDBClient({});

// POST /admin/timetable
router.post('/', upload.none(), async (req, res) => {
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

// GET /admin/timetable
router.get('/', async (req, res) => {
  try {
    const result = await client.send(
      new ScanCommand({
        TableName: 'Timetable',
      })
    );

    const timetables = result.Items?.map(item => ({
      id: item.id?.S,
      classId: item.classId?.S,
      className: item.className?.S,
      startTime: item.startTime?.S,
      endTime: item.endTime?.S,
      date: item.date?.S,
      recurring: item.recurring?.S,
      createdAt: item.createdAt?.S
    })) || [];

    res.json(timetables);
  } catch (error) {
    console.error('Error fetching timetables:', error);
    res.status(500).json({ error: 'Failed to fetch timetables' });
  }
});

export default router;