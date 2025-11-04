import express from 'express';
import { getSchoolActions, createSchoolAction, acknowledgeAction } from '../teachers/schoolactions/schoolactions.ts';

const router = express.Router();

// GET /teacher/schoolactions
router.get('/', async (req, res) => {
  try {
    const teacherId = req.query.teacherId as string || 'teacher1';
    const actions = await getSchoolActions(teacherId);
    res.json(actions);
  } catch (error) {
    console.error('Error fetching school actions:', error);
    res.status(500).json({ error: 'Failed to fetch school actions' });
  }
});

// POST /teacher/schoolactions
router.post('/', async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    const action = await createSchoolAction({ title, description, priority });
    res.status(201).json(action);
  } catch (error) {
    console.error('Error creating school action:', error);
    res.status(500).json({ error: 'Failed to create school action' });
  }
});

// PATCH /teacher/schoolactions/:actionId/acknowledge
router.patch('/:actionId/acknowledge', async (req, res) => {
  try {
    const { actionId } = req.params;
    const { teacherId } = req.body;
    await acknowledgeAction(actionId, teacherId || 'teacher1');
    res.json({ success: true });
  } catch (error) {
    console.error('Error acknowledging action:', error);
    res.status(500).json({ error: 'Failed to acknowledge action' });
  }
});

export default router;