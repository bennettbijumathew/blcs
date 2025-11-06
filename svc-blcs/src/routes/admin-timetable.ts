import express from 'express';
import { PutCommand, ScanCommand } from '@aws-sdk/lib-dynamodb';
import { v4 as uuidv4 } from 'uuid';
import multer from 'multer';
import { ddbDocClient } from '../utils/dynamoClient.ts';

const router = express.Router();
const upload = multer();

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

    await ddbDocClient.send(
      new PutCommand({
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
    const result = await ddbDocClient.send(
      new ScanCommand({
        TableName: 'Timetable'
      })
    );

    if (result.Items === undefined) {
      return res.status(500).json({ error: 'Failed to fetch timetables' });
    }

    const timetables = result.Items.map(item => ({
      id: item.id,
      classId: item.classId,
      className: item.className,
      startTime: item.startTime,
      endTime: item.endTime,
      date: item.date,
      recurring: item.recurring,
      createdAt: item.createdAt
    })) || [];

    res.json(timetables);
  } catch (error) {
    console.error('Error fetching timetables:', error);
    res.status(500).json({ error: 'Failed to fetch timetables' });
  }
});

export default router;