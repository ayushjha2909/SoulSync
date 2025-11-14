const express = require("express");
const router = express.Router();
const Mood = require("../models/Mood");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "SECRETKEY";

function verify(req) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  return jwt.verify(token, JWT_SECRET);
}

router.get("/", async (req, res) => {
  try {
    const user = verify(req);
    const moods = await Mood.find({ userId: user.id }).sort({ created_at: -1 });
    res.json(moods);
  } catch {
    res.json([]);
  }
});

router.post("/", async (req, res) => {
  try {
    const user = verify(req);
    const entry = await Mood.create({
      userId: user.id,
      mood: req.body.mood,
      note: req.body.note,
      created_at: new Date(),
    });
    res.json(entry);
  } catch {
    res.json({ msg: "error" });
  }
});

module.exports = router;
