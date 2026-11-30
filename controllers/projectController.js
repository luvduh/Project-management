const mongoose = require("mongoose");
const { Project, STATUSES, PRIORITIES } = require("../models/Project");

function getFormData(body) {
  return {
    name: body.name,
    client: body.client,
    status: body.status,
    priority: body.priority,
    dueDate: body.dueDate || null,
    description: body.description,
  };
}

function getErrors(err) {
  return Object.values(err.errors).map((e) => e.message);
}

function findProject(id) {
  if (!mongoose.isValidObjectId(id)) return null;
  return Project.findById(id);
}

async function listProjects(req, res) {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.render("projects/index", { title: "Projects", projects });
}

function newProject(req, res) {
  res.render("projects/new", {
    title: "New project",
    project: {},
    errors: [],
    statuses: STATUSES,
    priorities: PRIORITIES,
  });
}

async function createProject(req, res) {
  const data = getFormData(req.body);

  try {
    await Project.create(data);
    res.redirect("/projects");
  } catch (err) {
    if (err.name !== "ValidationError") throw err;
    res.status(400).render("projects/new", {
      title: "New project",
      project: data,
      errors: getErrors(err),
      statuses: STATUSES,
      priorities: PRIORITIES,
    });
  }
}

async function showProject(req, res) {
  const project = await findProject(req.params.id);
  if (!project) return res.status(404).render("404");
  res.render("projects/show", { title: project.name, project });
}

module.exports = { listProjects, newProject, createProject, showProject };
