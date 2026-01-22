import { Schema, model, Types, Document } from 'mongoose';

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    verified: {
      type: Boolean,
      default: false,
    },
    profileImage: {
      type: String,
      default: null,
    },
    projects: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Project',
      },
    ],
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

export interface UserDocument extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  verified: boolean;
  profileImage: string | null;
  projects: Types.ObjectId[];
  subscription?: Types.ObjectId | null;
  preferences: boolean;
  role: string;
  onlineStatus: 'offline' | 'online';
}

const User = model<UserDocument>('User', userSchema);
export default User;
