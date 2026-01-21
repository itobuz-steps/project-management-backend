import { Schema, model, Document } from 'mongoose';

export interface IComments extends Document {
  taskId: Schema.Types.ObjectId;
  message: string;
  author: Schema.Types.ObjectId;
  attachment: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

const commentsSchema = new Schema<IComments>(
  {
    taskId: {
      type: Schema.Types.ObjectId,
      ref: 'Tasks',
      required: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
    },
    author: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    attachment: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

const Comments = model<IComments>('Comments', commentsSchema);
export default Comments;
