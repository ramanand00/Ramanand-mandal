const router = require("express").Router();
const auth = require("../middlewares/auth.middleware");
const Project = require("../models/Project");

router.post("/", auth, async (req, res) => {
  const project = await Project.create(req.body);
  res.json(project);
});

router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

router.delete("/:id", auth, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
