const express = require("express");
const projectController = require("../controllers/projectController");

const router = express.Router();

router.get("/", projectController.listProjects);
router.get("/new", projectController.newProject);
router.post("/", projectController.createProject);
router.get("/:id", projectController.showProject);
router.get("/:id/edit", projectController.editProject);
router.post("/:id/edit", projectController.updateProject);
router.post("/:id/delete", projectController.deleteProject);

module.exports = router;
