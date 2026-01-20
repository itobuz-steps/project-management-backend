import type { Request, Response, NextFunction } from 'express';
import Subscription from '../models/SubscriptionModel.ts';
import User from '../models/User.ts';
import Notification from '../models/Notification.ts';
import Project from '../models/Project.ts';

interface AuthenticatedRequest extends Request {
  user: {
    _id: string;
  };
}

export async function saveSubscription(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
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

export async function getAllNotificationsByProject(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { id: projectId } = req.params;
    const page = parseInt(req.query.page as string, 10);
    const limit = parseInt(req.query.limit as string, 10);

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

export async function deleteNotification(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { notificationId } = req.params;
    await Notification.deleteOne({ _id: notificationId });

    res.status(200).json({ success: true, message: 'deleted successfully' });
  } catch (error) {
    next(error);
  }
}
