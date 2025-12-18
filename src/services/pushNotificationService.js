import Project from '../models/Project.js';
import Subscription from '../models/SubscriptionModel.js';
import webPushNotification from './webPushService.js';

async function pushNotification(projectId, payload) {
  const project = await Project.findById(projectId).populate({
    path: 'members.user',
    select: 'subscription',
  });

  if (!project) {
    return;
  }

  for (const member of project.members) {
    if (!member.user?.subscription) {
      continue;
    }

    const subscription = await Subscription.findOne({
      _id: member.user.subscription,
    });

    console.log(subscription);

    webPushNotification(subscription, payload);
  }
}

export default pushNotification;
