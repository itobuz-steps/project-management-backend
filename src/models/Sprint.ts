import { Schema, model, Document } from 'mongoose';

interface ISprint extends Document {
  key: string;
  tasks: Schema.Types.ObjectId[];
  dueDate?: Date;
  isCompleted: boolean;
  storyPoint: number;
  projectId: Schema.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const sprintSchema = new Schema<ISprint>(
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

const Sprint = model<ISprint>('Sprint', sprintSchema);

export default Sprint;
