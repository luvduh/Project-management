const mongoose = require("mongoose");

const STATUSES = ["Planning", "In Progress", "On Hold", "Completed"];
const PRIORITIES = ["Low", "Medium", "High"];

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Project name is required"],
      trim: true,
      maxlength: [80, "Project name must be 80 characters or less"],
    },
    client: {
      type: String,
      trim: true,
      maxlength: [60, "Client must be 60 characters or less"],
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: "Choose a valid status" },
      default: "Planning",
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: "Choose a valid priority" },
      default: "Medium",
    },
    dueDate: {
      type: Date,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description must be 1000 characters or less"],
    },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

module.exports = { Project, STATUSES, PRIORITIES };
