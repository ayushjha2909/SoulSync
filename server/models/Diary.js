const mongoose = require("mongoose");

const DiarySchema = new mongoose.Schema({
  userId: String,
  content: String,
  created_at: Date,
});

module.exports = mongoose.model("Diary", DiarySchema);
