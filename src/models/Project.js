import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["kanban", "scrum", "bug-tracker"],
      required: true,
    },
    priority: {
      type: String,
      default: "medium",
      trim: true,
    },
    members: {
      type: [String], 
      default: [],
    },
    memberLead: {
      type: String,
      required: true, 
      trim: true,
    },
    lastKey: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
