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
      const newSubscription = new Subscription(subscription);
      user.subscription = newSubscription._id;
      await newSubscription.save();
      await user.save();
    }
  } catch (error) {
    next(error);
  }
}
