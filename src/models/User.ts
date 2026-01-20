import { Schema, model, Types } from 'mongoose';
import type { InferSchemaType } from 'mongoose';

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    verified: { type: Boolean, default: false },
    profileImage: { type: String, default: null },
    projects: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: 'Project',
        },
      ],
      default: [],
    },
    subscription: {
      type: Schema.Types.ObjectId,
      ref: 'Subscription',
    },
    preferences: {
      type: Boolean,
      default: true,
    },
    role: {
      type: String,
      default: 'admin',
    },
    onlineStatus: {
      type: String,
      enum: ['offline', 'online'],
      default: 'offline',
    },
  },
  { timestamps: true }
);

export type UserDocument = InferSchemaType<typeof userSchema>;
const User = model<UserDocument>('User', userSchema);
export default User;
