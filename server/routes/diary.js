const express = require("express");
const router = express.Router();
const Diary = require("../models/Diary");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "SECRETKEY";

function verify(req) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  return jwt.verify(token, JWT_SECRET);
}

router.get("/", async (req, res) => {
  try {
    const user = verify(req);
    const list = await Diary.find({ userId: user.id }).sort({ created_at: -1 });
    res.json(list);
  } catch {
    res.json([]);
  }
});

router.post("/", async (req, res) => {
  try {
    const user = verify(req);
    const entry = await Diary.create({
      userId: user.id,
      content: req.body.content,
      created_at: new Date(),
    });
    res.json(entry);
  } catch {
    res.json({ msg: "error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Diary.findByIdAndDelete(req.params.id);
    res.json({ msg: "deleted" });
  } catch {
    res.json({ msg: "error" });
  }
});

module.exports = router;
