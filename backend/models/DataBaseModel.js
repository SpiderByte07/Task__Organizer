const mongoose = require("mongoose");

// Define Task Schema
const taskSchema = new mongoose.Schema({
  taskName: { type: String, required: true },
  endDate: { type: Date, required: true },
  priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now },
});

// Define Database Schema
const databaseSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  tasks: [taskSchema], // <-- array of tasks
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Database", databaseSchema);
