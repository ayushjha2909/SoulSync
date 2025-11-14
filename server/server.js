const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth");
const chatRoutes = require("./routes/chat");
const diaryRoutes = require("./routes/diary");
const moodRoutes = require("./routes/mood");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/diary", diaryRoutes);
app.use("/api/mood", moodRoutes);

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/soulsync")
  .then(() => console.log("🔥 MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
