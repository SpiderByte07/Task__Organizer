// backend/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const taskRoutes = require("./routes/taskRoutes");

// 1. Import your new auth routes
const authRoutes = require("./routes/authRoutes");

dotenv.config();
const app = express();

// ... (Middleware, CORS, and express.json setup)
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use(express.json());


// ... (MongoDB connection)
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/taskOrganizerDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));


// API routes
// 2. Add the auth routes. By convention, they live at '/api/auth'
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("----------------------------------------------------");
  console.log(`🚀 Server running successfully on port ${PORT}`);
  console.log(`🌐 Auth API endpoints: http://localhost:${PORT}/api/auth`);
  console.log(`🌐 Task API endpoint:  http://localhost:${PORT}/api/tasks`);
  console.log("----------------------------------------------------");
});