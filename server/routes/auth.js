const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "SECRETKEY";

router.post("/register", async (req, res) => {
  const { username, password } = req.body;

  const exists = await User.findOne({ username });
  if (exists) return res.json({ msg: "user exists" });

  const hash = await bcrypt.hash(password, 10);

  await User.create({
    username,
    password: hash,
  });

  res.json({ msg: "ok" });
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });

  if (!user) return res.json({ msg: "invalid" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.json({ msg: "invalid" });

  const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "7d" });

  res.json({ access_token: token });
});

module.exports = router;
