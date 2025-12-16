import pushNotification from '../services/pushNotificationService.js';

async function sendPushNotification(req, res,next) {
  try {
    const { projectId, title, body } = req.body;
    const payload = { title, body };
    await pushNotification(projectId, payload);
    res.status(200).json({ message: 'notification got sent successfully' });
  } catch (error) {
    next(error);
  }
}

export default sendPushNotification;
