import express from 'express';

import sendPushNotification from '../controllers/pushNotificationController';

const notificationRouter = express.Router();
notificationRouter.post('/send',sendPushNotification)