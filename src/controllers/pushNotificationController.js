import Subscription from '../models/SubscriptionModel.ts';
import User from '../models/User.ts';
import Notification from '../models/Notification.js';
import Project from '../models/Project.ts';

export async function saveSubscription(req, res, next) {
  try {
    const { email, subscription } = req.body;

    const user = await User.findOne({ email });

    if (user) {
      const savedSubscription = await Subscription.findOneAndUpdate(
        { endpoint: subscription.endpoint },
        { $set: subscription },
        {
          new: true,
          upsert: true,
          setDefaultsOnInsert: true,
        }
      );

      await User.findByIdAndUpdate(user._id, {
        subscription: savedSubscription._id,
      });
    }
  } catch (error) {
    next(error);
  }
}

export async function getAllNotificationsByProject(req, res, next) {
  try {
    const { id: projectId } = req.params;
    const page = +req.query.page;
    const limit = +req.query.limit;

    const skip = page * limit;

    const userProjects = await Project.find({ 'members.user': req.user._id });

    const notifications = await Notification.find({
      projectId: { $in: userProjects.map((p) => p._id) },
    })
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit);

    const total = await Notification.countDocuments({ projectId });

    res.status(200).json({
      success: true,
      result: notifications,
      pagination: {
        page,
        limit,
        total,
        hasMore: skip + notifications.length < total,
      },
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteNotification(req, res, next) {
  try {
    const { notificationId } = req.params;
    await Notification.deleteOne(notificationId);

    res.status(200).json({ success: true, message: 'deleted successfully' });
  } catch (error) {
    next(error);
  }
}
