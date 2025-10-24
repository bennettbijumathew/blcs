/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import express from 'express';
import { ddbDocClient } from '../../utils/dynamoClient.ts';
import { ScanCommand } from '@aws-sdk/lib-dynamodb';

const router = express.Router();

// GET /api/admin/stats - Get live counts from DynamoDB Users table
router.get('/stats', async (req, res) => {
  try {
    // Get all users from DynamoDB
    const command = new ScanCommand({
      TableName: 'Users',
      FilterExpression: 'METADATA = :details',
      ExpressionAttributeValues: {
        ':details': 'Details'
      }
    });

    const result = await ddbDocClient.send(command);
    const users = result.Items ?? [];

    // Count users by ID prefix
    let studentCount = 0;
    let teacherCount = 0;
    let guardianCount = 0;

    users.forEach(user => {
      const id = user.ID || '';
      if (id.startsWith('Student::')) {
        studentCount++;
      } else if (id.startsWith('Teacher::')) {
        teacherCount++;
      } else if (id.startsWith('Guardian::')) {
        guardianCount++;
      }
    });

    console.log('DynamoDB counts:', { studentCount, teacherCount, guardianCount });

    res.json({
      students: studentCount,
      teachers: teacherCount,
      guardians: guardianCount,
      total: studentCount + teacherCount + guardianCount
    });

  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

export default router;