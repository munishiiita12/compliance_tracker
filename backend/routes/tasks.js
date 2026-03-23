const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks (can filter by clientId query param)
router.get('/', async (req, res) => {
  try {
    const { clientId } = req.query;
    let query = {};
    if (clientId) {
      query.client_id = clientId;
    }
    const tasks = await Task.find(query).sort({ due_date: 1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/tasks
router.post('/', async (req, res) => {
  try {
    const task = new Task(req.body);
    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/tasks/:id
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
