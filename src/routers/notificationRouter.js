import express from 'express';

import {
  sendPushNotification,
  saveSubscription,
} from '../controllers/pushNotificationController.js';

const notificationRouter = express.Router();

notificationRouter.post('/send', sendPushNotification);
notificationRouter.post('/subscribe', saveSubscription);

export default notificationRouter;
