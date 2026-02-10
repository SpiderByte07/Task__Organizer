const express = require('express');
const router = express.Router();
const Task = require('../models/Task.js');

// 1. Import the authentication middleware
const authMiddleware = require('../middleware/authMiddleware.js');

// 2. Apply the middleware to ALL routes in this file
// From this point on, all routes here are protected
// and will have `req.user.id` available
router.use(authMiddleware);

// === GET /api/tasks ===
// (Get all tasks *for the logged-in user*)
router.get('/', async (req, res) => {
  try {
    // 3. Find only tasks where 'user' matches the logged-in user's ID
    const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    console.error('Error fetching tasks:', err);
    res.status(500).json({ message: 'Server error while fetching tasks' });
  }
});

// === POST /api/tasks ===
// (Create a new task *for the logged-in user*)
router.post('/', async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const newTask = new Task({
      title,
      description,
      priority,
      dueDate,
      user: req.user.id, // 4. Attach the user's ID
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (err) {
    console.error('Error creating task:', err);
    res.status(500).json({ message: 'Server error while creating task' });
  }
});

// === PUT /api/tasks/:id ===
// (Update a task *owned by the logged-in user*)
router.put('/:id', async (req, res) => {
  try {
    const { title, description, priority, dueDate } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    // 5. First, check if the task exists
    let task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // 6. Second, check if the user owns this task
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    // 7. If all checks pass, update the task
    const updateData = { title, description, priority, dueDate };
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    res.json(updatedTask);
    
  } catch (err) {
    console.error('Error updating task:', err);
    res.status(500).json({ message: 'Server error while updating task' });
  }
});

// === DELETE /api/tasks/:id ===
// (Delete a task *owned by the logged-in user*)
router.delete('/:id', async (req, res) => {
  try {
    // 8. First, check if the task exists
    let task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    // 9. Second, check if the user owns this task
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    // 10. If all checks pass, delete the task
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted successfully' });
    
  } catch (err) {
    console.error('Error deleting task:', err);
    res.status(500).json({ message: 'Server error while deleting task' });
  }
});

module.exports = router;