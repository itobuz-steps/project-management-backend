import { Types } from 'mongoose';
import User from '../models/User.ts';
import type { UserDocument } from '../models/User.ts';
import Notification from '../models/Notification.ts';
import type { INotification } from '../models/Notification.ts';
import type { ISubscription } from '../models/SubscriptionModel.ts';
import webPushNotification from './webPushService.ts';

type ObjectIdLike = string | Types.ObjectId;

export interface PushNotificationPayload {
  title: string;
  message?: string;
  projectId?: ObjectIdLike;
  taskId?: ObjectIdLike;
  profileImage?: string | null;
}

export async function pushNotificationToUser(
  userId: ObjectIdLike,
  payload: PushNotificationPayload
): Promise<INotification> {
  const user = await User.findById(userId).populate<{
    subscription: ISubscription;
  }>('subscription');

  if (!user) {
    throw new Error('User not found');
  }

  const notification = await Notification.create({
    userId: user._id, // keep ObjectId, NOT string
    title: payload.title,
    message: payload.message,
    projectId: payload.projectId,
    taskId: payload.taskId,
    profileImage: payload.profileImage,
  });

  const newPayload = {
    ...payload,
    createdAt: notification.createdAt,
    projectId: payload.projectId?.toString() || '', // Ensure projectId is always a string
    taskId: payload.taskId?.toString() || '', // Ensure taskId is always a string
  };

  if (user.subscription) {
    webPushNotification(user.subscription, newPayload);
  }

  return notification;
}
