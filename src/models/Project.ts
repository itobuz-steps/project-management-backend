import { Schema, model, Types } from 'mongoose';
import type { InferSchemaType } from 'mongoose';

const projectSchema = new Schema(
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

export type ProjectDocument = InferSchemaType<typeof projectSchema>;
const Project = model < ProjectDocument > ('Project', projectSchema);

export default Project;