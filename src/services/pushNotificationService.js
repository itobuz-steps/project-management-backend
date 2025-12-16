import Project from '../models/Project.js';
import webPushNotification from './webPushService.js';

async function pushNotification(projectId, payload) {
  const project = await Project.findById(projectId).populate({
    path: 'members.user',
    select: 'subscription',
  });

  console.log(project.members[0]);

  if (!project) {
    return;
  }

  for (const member of project.members) {
    if (!member.user?.subscription) {
      continue;
    }

    for (const subscription of member.user.subscription) {
      webPushNotification(subscription, payload);
    }
  }
}

export default pushNotification;
