import mongoose from "mongoose";

const BugSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    priority: { type: String, enum: ["Low", "Medium", "High"], default: "Low" },

    // Status workflow
    status: { 
      type: String, 
      enum: ["New", "Assigned", "In Progress", "Fixed", "Verified", "Reopened"], 
      default: "New" 
    },

    // Bug reporter
    reporter: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // Users assigned to handle the bug
    assignees: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

    // Project details
    project: { type: String, required: true },

    // Team leader for this bug
    teamLeader: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true } // Adds createdAt & updatedAt
);

export default mongoose.model("Bug", BugSchema);
