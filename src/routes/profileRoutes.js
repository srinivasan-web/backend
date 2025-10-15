const express = require("express");
const auth = require("../middleware/authMiddleware");
const { User } = require("../models");

const router = express.Router();

router.get("/", auth, async (req, res) => {
  // req.user from middleware
  res.json({ user: req.user });
});

router.put("/", auth, async (req, res) => {
  const { name } = req.body;
  try {
    req.user.name = name || req.user.name;
    await req.user.save();
    res.json({ user: req.user });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
