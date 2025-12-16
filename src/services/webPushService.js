import webPush from 'web-push';
import { config } from '../config/config.js';

webPush.setVapidDetails(
  'mailto:shaswatabiswas707@gmail.com',
  config.PUBLIC_KEY,
  config.PRIVATE_KEY
);

const webPushNotification = async (subscription, payload) => {
  try {
    await webPush.sendNotification(subscription, JSON.stringify(payload));
  } catch (error) {
    console.log('failed to send notification', error);
  }
};

export default webPushNotification;
