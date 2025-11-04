import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['kanban', 'scrum'],
      required: true,
    },
    columns: {
      type: [String],
      default: ['todo', 'in-progress', 'done', 'review'],
    },
    members: {
      type: [
        {
          user: {
            type: mongoose.Types.ObjectId,
            ref: 'User',
          },
          role: { type: String, enum: ['member', 'admin'] },
        },
      ],
      default: [],
    },
    memberLead: {
      type: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
      },
      required: true,
      trim: true,
    },
    lastKey: {
      type: Number,
      default: 0,
      min: 0,
    },
    tasks: [
      {
        type: mongoose.Types.ObjectId,
        ref: 'Tasks',
      },
    ],
  },
  { timestamps: true }
);

const Project = mongoose.model('Project', projectSchema);

export default Project;
