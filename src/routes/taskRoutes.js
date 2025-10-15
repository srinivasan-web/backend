const express = require("express");
const { Op } = require("sequelize");
const auth = require("../middleware/authMiddleware");
const { Task } = require("../models");

const router = express.Router();

// Create Task
router.post("/", auth, async (req, res) => {
  try {
    const { title, description, status } = req.body;
    if (!title) return res.status(400).json({ error: "Title required" });

    const task = await Task.create({
      title,
      description: description || "",
      status: status || "todo",
      user_id: req.user.id,
    });

    res.status(201).json({ task });
  } catch (err) {
    console.error("Task Creation Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Get All Tasks
router.get("/", auth, async (req, res) => {
  try {
    const { q, status } = req.query;
    const where = { user_id: req.user.id };
    if (status) where.status = status;
    if (q) where.title = { [Op.like]: `%${q}%` };

    const tasks = await Task.findAll({ where, order: [["id", "DESC"]] });
    res.json({ tasks });
  } catch (err) {
    console.error("Task Fetch Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Update Task
router.put("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!task) return res.status(404).json({ error: "Task not found" });

    const { title, description, status } = req.body;
    task.title = title ?? task.title;
    task.description = description ?? task.description;
    task.status = status ?? task.status;

    await task.save();
    res.json({ task });
  } catch (err) {
    console.error("Update Task Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Delete Task
router.delete("/:id", auth, async (req, res) => {
  try {
    const task = await Task.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!task) return res.status(404).json({ error: "Task not found" });

    await task.destroy();
    res.json({ success: true });
  } catch (err) {
    console.error("Delete Task Error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
