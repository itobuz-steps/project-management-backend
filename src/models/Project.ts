import mongoose, { Schema, model, Document } from 'mongoose';

export interface IProject extends Document {
  name: string;
  projectType: 'kanban' | 'scrum';
  columns: string[];
  members: {
    user: mongoose.Types.ObjectId;
    role: 'member' | 'admin';
  }[];
  memberLead: Schema.Types.ObjectId;
  prefix?: string;
  lastKey: number;
  sprintCount: number;
  currentSprint: Schema.Types.ObjectId | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const projectSchema = new Schema<IProject>(
  {
    name: {
      type: String,
      required: true,
    },
    projectType: {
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
            type: Schema.Types.ObjectId,
            ref: 'User',
          },
          role: { type: String, enum: ['member', 'admin'] },
        },
      ],
      default: [],
    },
    memberLead: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      trim: true,
    },
    prefix: {
      type: String,
    },
    lastKey: {
      type: Number,
      default: 0,
      min: 0,
    },
    sprintCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    currentSprint: {
      type: Schema.Types.ObjectId,
      ref: 'Sprint',
      default: null,
      trim: true,
    },
  },
  { timestamps: true }
);

const Project = model<IProject>('Project', projectSchema);

export default Project;
