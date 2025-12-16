import express from 'express';

import sendPushNotification from '../controllers/pushNotificationController.js';

const notificationRouter = express.Router();
notificationRouter.post('/send', sendPushNotification);

export default notificationRouter;
