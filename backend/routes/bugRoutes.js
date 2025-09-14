import express from "express";
import Bug from "../models/Users.js";

const router = express.Router();

// Create Bug
router.post("/", async (req, res) => {
  try {
    const bug = new Bug(req.body);
    await bug.save();
    res.json(bug);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get All Bugs
router.get("/", async (req, res) => {
  const bugs = await Bug.find().sort({ createdAt: -1 });
  res.json(bugs);
});

// Update Bug / Toggle Status
router.put("/:id", async (req, res) => {
  try {
    const bug = await Bug.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(bug);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete Bug
router.delete("/:id", async (req, res) => {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);
    if (!bug) return res.status(404).json({ message: "Bug not found" });
    res.json({ message: "Bug deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
