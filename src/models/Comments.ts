import { Schema, model } from 'mongoose';
import type { InferSchemaType } from 'mongoose';

const commentsSchema = new Schema(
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
      default: null
    },
  },
  { timestamps: true }
);

export type CommentsDocument = InferSchemaType<typeof commentsSchema>;
const Comments = model < CommentsDocument > ('Comments', commentsSchema);

export default Comments;