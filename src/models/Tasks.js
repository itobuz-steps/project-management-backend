import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 1000,
    },
    type: {
      type: String,
      enum: ['bug', 'feature', 'task', 'story'],
      required: true,
    },
    key: {
      type: String,
      unique: true,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ['todo', 'in-progress', 'done', 'review'],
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
    blocks: {
      type: [String],
      default: [],
    },
    blockedBy: {
      type: [String],
      default: [],
    },
    relatesTo: {
      type: [String],
      default: [],
    },
    dueDate: {
      type: Date,
    },
    reporter: {
      type: String,
      required: true,
      trim: true,
    },
    assignee: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

const Ticket = mongoose.model('Ticket', ticketSchema);

export default Ticket;
