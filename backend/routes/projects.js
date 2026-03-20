const express = require("express");
const router = express.Router();
const Project = require("../models/Project");

// GET all workspaces
router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

// CREATE workspace
router.post("/", async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.json(project);
});
// UPDATE workspace
router.put("/:id", async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update workspace" });
  }
});

// DELETE workspace
router.delete("/:id", async (req, res) => {
  try {
    const Task = require("../models/Task");
    // Delete all tasks for this project
    await Task.deleteMany({ projectId: req.params.id });
    // Delete the project itself
    await Project.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete workspace" });
  }
});

module.exports = router; 