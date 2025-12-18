import Subscription from '../models/SubscriptionModel.js';
import User from '../models/User.js';
import pushNotification from '../services/pushNotificationService.js';

//this is browser sending the push notifictin to the service workder
export async function sendPushNotification(projectId, payload = {}) {
  try {
    await pushNotification(projectId, payload);
  } catch (error) {
    console.error(error);
    // next(error);
  }
}

export async function saveSubscription(req, res, next) {
  try {
    const { email, subscription } = req.body;

    console.log('subscription object', subscription);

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
