// backend/routes/databaseRoutes.js
const express = require("express");
const Database = require("../models/DataBaseModel");

const router = express.Router();

// CREATE a database
router.post("/", async (req, res) => {
  try {
    const { name, username } = req.body;
    const newDB = new Database({ name, username });
    await newDB.save();
    res.status(201).json(newDB);
  } catch (error) {
    console.error("❌ Error creating database:", error.message);
    res.status(400).json({ error: error.message });
  }
});

// READ all databases
router.get("/", async (req, res) => {
  try {
    const databases = await Database.find();
    res.json(databases);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// UPDATE database info
router.put("/:id", async (req, res) => {
  try {
    const { name, username } = req.body;
    const updatedDB = await Database.findByIdAndUpdate(
      req.params.id,
      { name, username, updatedAt: Date.now() },
      { new: true }
    );
    res.json(updatedDB);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE a database
router.delete("/:id", async (req, res) => {
  try {
    await Database.findByIdAndDelete(req.params.id);
    res.json({ message: "Database deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ADD a new task
router.post("/:id/tasks", async (req, res) => {
  try {
    const { taskName, endDate, priority, notes } = req.body;
    const db = await Database.findById(req.params.id);
    if (!db) return res.status(404).json({ error: "Database not found" });

    db.tasks.push({ taskName, endDate, priority, notes });
    await db.save();
    res.status(201).json(db);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// UPDATE a specific task
router.put("/:dbId/tasks/:taskId", async (req, res) => {
  try {
    const { taskName, endDate, priority, notes } = req.body;
    const db = await Database.findById(req.params.dbId);
    if (!db) return res.status(404).json({ error: "Database not found" });

    const task = db.tasks.id(req.params.taskId);
    if (!task) return res.status(404).json({ error: "Task not found" });

    task.taskName = taskName;
    task.endDate = endDate;
    task.priority = priority;
    task.notes = notes;
    await db.save();

    res.json(db);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE a specific task
router.delete("/:dbId/tasks/:taskId", async (req, res) => {
  try {
    const db = await Database.findById(req.params.dbId);
    if (!db) return res.status(404).json({ error: "Database not found" });

    const task = db.tasks.id(req.params.taskId);
    if (!task) return res.status(404).json({ error: "Task not found" });

    task.deleteOne();
    await db.save();

    res.json(db);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
