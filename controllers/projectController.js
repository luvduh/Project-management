const { Project } = require("../models/Project");

async function listProjects(req, res) {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.render("projects/index", { title: "Projects", projects });
}

module.exports = { listProjects };
