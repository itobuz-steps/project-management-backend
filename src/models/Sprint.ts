import { Schema, model, Types } from 'mongoose';
import type { InferSchemaType } from 'mongoose';

const sprintSchema = new Schema(
  {
    key: {
      type: String,
      required: true,
    },
    tasks: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Project',
        },
      ],
      default: [],
    },
    dueDate: { type: Date },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    storyPoint: {
      type: Number,
      default: 0,
    },
    projectId: {
      type: Schema.Types.ObjectId,
      ref: 'Project',
    },
  },
  {
    timestamps: true,
  }
);

export type SprintDocument = InferSchemaType<typeof sprintSchema>;
const Sprint = model < SprintDocument > ('Sprint', sprintSchema);

export default Sprint;