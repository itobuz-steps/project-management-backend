import Notification from '../models/NotificationModel';

export async function lazyLoading(req, res) {
  const { projectId, offset, limit } = req.query;

  const notification = await Notification.find({ projectId })
    .sort({ createdAt: -1 })
    .skip({ offset })
    .limit({ limit });

  res.json(notification);
}
