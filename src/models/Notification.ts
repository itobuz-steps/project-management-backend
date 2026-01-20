import { Schema, model } from 'mongoose';
import type { InferSchemaType } from 'mongoose';

const notificationSchema = new Schema(
  {
    userId: {
      type: String,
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
      default: null
    },
    unread: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export type NotificationDocument = InferSchemaType<typeof notificationSchema>;
const Notification = model < NotificationDocument > ('Notification', notificationSchema);

export default Notification;