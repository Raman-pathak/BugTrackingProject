const express = require("express");
const router = express.Router();
const Bug = require("../models/Bug");

// GET all bugs
router.get("/", async (req, res) => {
  try {
    const bugs = await Bug.find().sort({ createdAt: -1 });
    res.json(bugs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create bug
router.post("/", async (req, res) => {
  try {
    const bug = new Bug(req.body);
    const savedBug = await bug.save();
    res.status(201).json(savedBug);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT update bug
router.put("/:id", async (req, res) => {
  try {
    const updatedBug = await Bug.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedBug);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
