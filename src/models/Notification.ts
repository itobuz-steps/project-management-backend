import { Schema, model, Document, Types } from 'mongoose';

export interface INotification extends Document<Types.ObjectId> {
  _id: Types.ObjectId;

  userId: string;
  taskId?: string;
  projectId?: string;

  title: string;
  message?: string;
  profileImage?: string | null;

  unread: boolean;

  createdAt: Date;
  updatedAt: Date;
}

const notificationSchema = new Schema<INotification>(
  {
    userId: {
      type: String,
      required: true,
    },
    taskId: {
      type: String,
    },
    projectId: {
      type: String,
    },
    title: {
      type: String,
      default: 'Notification',
    },
    message: {
      type: String,
    },
    profileImage: {
      type: String,
      default: null,
    },
    unread: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Notification = model<INotification>('Notification', notificationSchema);

export default Notification;
