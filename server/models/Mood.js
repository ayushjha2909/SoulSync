const mongoose = require("mongoose");

const MoodSchema = new mongoose.Schema({
  userId: String,
  mood: Number,
  note: String,
  created_at: Date,
});

module.exports = mongoose.model("Mood", MoodSchema);
