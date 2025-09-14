const mongoose = require("mongoose");

const bugSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },
    status: {
      type: String,
      enum: [
        "New/Open",
        "Assigned",
        "In Progress",
        "Fixed/Resolved",
        "Verified/Closed",
        "Reopened",
        "Deferred",
        "Duplicate",
        "Cannot Reproduce"
      ],
      default: "New/Open"
    },
    project: { type: String, default: "Not assigned" },
    teamLeader: { type: String, default: "Not assigned" },
    reportedBy: { type: String, default: "Anonymous" },
    featured: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bug", bugSchema);
