import Project from '../models/Project';
import webPushNotification from './webPushService';

async function pushNotification(projectId, payload) { // this can break
  const project = await Project.findById(projectId);
  if (project && project.members) {
    project.members.subscription.forEach((subscription) => {
      webPushNotification(subscription, payload);
    });
  }
}

export default pushNotification;
