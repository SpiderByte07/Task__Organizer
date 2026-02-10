const mongoose = require('mongoose');
const { Schema } = mongoose; // Import Schema

// This schema defines the structure of a task document
const taskSchema = new mongoose.Schema({
  // --- ADD THIS BLOCK ---
  // This links the Task to a User
  // 'ref' tells Mongoose which model this ID refers to
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  // -----------------------

  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: false,
  },
  priority: {
    type: String,
    enum: ['High', 'Medium', 'Low'],
    default: 'Medium',
  },
  status: {
    type: String,
    enum: ['To Do', 'In Progress', 'Done'],
    default: 'To Do',
  },
  dueDate: {
    type: Date,
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;