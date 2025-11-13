import mongoose from 'mongoose';

const tasksSchema = new mongoose.Schema(
  {
    projectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      trim: true,
      default: null,
      maxlength: 1000,
    },
    type: {
      type: String,
      enum: ['bug', 'feature', 'task'],
      required: true,
    },
    key: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['todo', 'in-progress', 'done'],
      default: 'todo',
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    tags: {
      type: [String],
      default: [],
    },
    dueDate: {
      type: Date,
      default: null,
    },
    reporter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assignee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    storyPoint: {
      type: Number,
      default: 0,
    },
    subTask: {
      type: [
        {
          type: mongoose.Types.ObjectId,
          ref: 'Task',
        },
      ],
      default: [],
    },
    attachments: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const Tasks = mongoose.model('Tasks', tasksSchema);

export default Tasks;
