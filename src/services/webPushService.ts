import webPush from 'web-push';
import type { PushSubscription } from 'web-push';
import { config } from '../config/config.ts';

webPush.setVapidDetails(
  'mailto:shaswata@itobuz.com',
  config.PUBLIC_KEY as string,
  config.PRIVATE_KEY as string
);

export interface WebPushPayload {
  title: string;
  message?: string;
  projectId?: string;
  taskId?: string;
  profileImage?: string | null;
  createdAt?: Date;
}

const webPushNotification = async (
  subscription: PushSubscription,
  payload: WebPushPayload
): Promise<void> => {
  try {
    await webPush.sendNotification(subscription, JSON.stringify(payload));
  } catch (error) {
    console.error('Web push error:', error);
  }
};

export default webPushNotification;
