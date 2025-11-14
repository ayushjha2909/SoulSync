const express = require("express");
const router = express.Router();

router.post("/", async (req, res) => {
  const { text } = req.body;

  // Temporary response
  const reply = "I'm here with you. Tell me more.";

  res.json({ reply });
});

module.exports = router;
