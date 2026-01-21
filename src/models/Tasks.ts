import { Schema, model, Types, Document } from 'mongoose';

export interface ITask {
  projectId: Types.ObjectId;
  title: string;
  description: string | null;
  type: 'bug' | 'task' | 'story';
  key: string;
  status: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  tags: string[];
  blocks: string[];
  blockedBy: string[];
  relatesTo: string[];
  dueDate: Date | null;
  reporter: Types.ObjectId;
  assignee: Types.ObjectId | null;
  storyPoint: number;
  subTask: Types.ObjectId[];
  attachments: string[];
  parentTask: Types.ObjectId | null;
  createdAt?: Date;
  updatedAt?: Date;
}

export type TaskDocument = ITask & Document;

const taskSchema = new Schema<TaskDocument>(
  {
    projectId: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: null,
    },
    type: {
      type: String,
      enum: ['bug', 'task', 'story'],
      required: true,
    },
    key: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      required: true,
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
      default: null,
    },
    reporter: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assignee: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    storyPoint: {
      type: Number,
      default: 0,
    },
    subTask: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Task',
      },
    ],
    attachments: {
      type: [String],
      default: [],
    },
    parentTask: {
      type: Schema.Types.ObjectId,
      ref: 'Task',
      default: null,
    },
  },
  { timestamps: true }
);

const Task = model<TaskDocument>('Task', taskSchema);
export default Task;
