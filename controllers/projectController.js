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
  const search = (req.query.search || "").trim();
  const status = req.query.status || "";
  const filter = {};

  if (search) {
    const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const pattern = new RegExp(safeSearch, "i");
    filter.$or = [{ name: pattern }, { client: pattern }];
  }

  if (STATUSES.includes(status)) {
    filter.status = status;
  }

  const projects = await Project.find(filter).sort({ createdAt: -1 });

  const counts = { total: await Project.countDocuments() };
  for (const s of STATUSES) {
    counts[s] = await Project.countDocuments({ status: s });
  }

  res.render("projects/index", {
    title: "Projects",
    projects,
    counts,
    search,
    status,
    statuses: STATUSES,
  });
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

async function editProject(req, res) {
  const project = await findProject(req.params.id);
  if (!project) return res.status(404).render("404");
  res.render("projects/edit", {
    title: "Edit project",
    project,
    errors: [],
    statuses: STATUSES,
    priorities: PRIORITIES,
  });
}

async function updateProject(req, res) {
  const project = await findProject(req.params.id);
  if (!project) return res.status(404).render("404");

  const data = getFormData(req.body);
  project.set(data);

  try {
    await project.save();
    res.redirect(`/projects/${project._id}`);
  } catch (err) {
    if (err.name !== "ValidationError") throw err;
    res.status(400).render("projects/edit", {
      title: "Edit project",
      project: { ...data, _id: project._id },
      errors: getErrors(err),
      statuses: STATUSES,
      priorities: PRIORITIES,
    });
  }
}

async function deleteProject(req, res) {
  const project = await findProject(req.params.id);
  if (!project) return res.status(404).render("404");
  await project.deleteOne();
  res.redirect("/projects");
}

module.exports = {
  listProjects,
  newProject,
  createProject,
  showProject,
  editProject,
  updateProject,
  deleteProject,
};
