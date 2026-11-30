const express = require("express");
const projectController = require("../controllers/projectController");

const router = express.Router();

router.get("/", projectController.listProjects);
router.get("/new", projectController.newProject);
router.post("/", projectController.createProject);

module.exports = router;
