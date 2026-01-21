import cron from 'node-cron';
import Tasks from '../models/Tasks.ts';
import Project from '../models/Project.ts';
import { pushNotificationToUser } from '../services/pushNotificationService.ts';
import { sendEmailNotification } from '../services/emailNotificationService.ts';

export async function notificationSchedular() {
  console.log('Cron running');
  cron.schedule('0 0 */3 * * ', async () => {
    const now = new Date();

    try {
      const overDueTasks = await Tasks.find({ dueDate: { $lt: now } });

      for (const task of overDueTasks) {
        const projectForOverDueTask = await Project.findOne({
          _id: task.projectId,
        });

        if (!projectForOverDueTask) {
          continue;
        }

        const payload = {
          title: `Overdue Reminder for Task ${task.key} of ${projectForOverDueTask.name}`,
          projectId: task.projectId,
          message: `The task "${task.title}" is overdue! Please take action.`,
          taskId: task._id as string,
        };
        const assigneeId = task.assignee;
        const reporterId = task.reporter;

        if (assigneeId && assigneeId.toString() !== reporterId.toString()) {
          pushNotificationToUser(assigneeId, payload);
          pushNotificationToUser(reporterId, payload);
          sendEmailNotification(assigneeId, payload);
          sendEmailNotification(reporterId, payload);
        } else {
          pushNotificationToUser(reporterId, payload);
          sendEmailNotification(reporterId, payload);
        }
      }
    } catch (error) {
      console.error('Error in cron job:', error);
    }
  });
}
