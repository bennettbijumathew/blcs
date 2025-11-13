import express from 'express';
import { PutCommand, ScanCommand } from '@aws-sdk/lib-dynamodb';
import { v4 as uuidv4 } from 'uuid';
import multer from 'multer';
import { ddbDocClient } from '../utils/dynamoClient.ts';
import { moodleAPILink } from '../utils/moodle.ts';
import HttpError from "http-errors"

const router = express.Router();
const upload = multer();

// POST /admin/timetable
router.post('/', upload.none(), async (req, res) => {
  try {
    const { classId, className, startTime, endTime, date, recurring } = req.body;

    const timetableEntry = {
      id: uuidv4(),
      classId: classId.toString(),
      className: className,
      startTime: startTime,
      endTime: endTime,
      date: date,
      recurring: recurring,
      createdAt: new Date().toISOString()
    };

    await ddbDocClient.send(
      new PutCommand({
        TableName: 'Timetable',
        Item: timetableEntry,
      })
    );

    res.status(201).json({ 
      message: 'Timetable created successfully',
      id: timetableEntry.id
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

// GET /admin/timetable/getClassList
router.get('/getClassList', async (req, res) => {
  try {
    const moodleURL = `${moodleAPILink}&wsfunction=core_course_get_courses`;

    const classList = []

    const response = await fetch(moodleURL);
    const data = await response.json()

    for (let i = 0; i < data.length; i++) {      
        classList.push({
            id: data[i].id, 
            shortname: data[i].shortname, 
            fullname: data[i].fullname, 
            courseimage: data[i].courseimage, 
        })
    }

    res.status(200).send(classList);
  } 
  
  catch (err) {
      HttpError.isHttpError(err)
          ? res.status(err.status).send({ message: err.message })
          : res.status(500).send({ message: "Unknown error" });
  }
});

export default router;