//run a cron service
// get the tasks which are due past
//take the user Id of the users assigned for that
//send the notification to the task assignee ---> push and email both should be sent
import cron from 'cron';
import Tasks from '../models/Tasks';
import User from '../models/User';
import { pushNotificationToUser } from '../services/pushNotificationService';

cron.schedule('* 15 * * *', async () => {
  console.log('Cron running');

  const now = new Date();

  try {
    const overDueTasks = await Tasks.find({ dueDate: { $lt: now } });

    for (const task of overDueTasks) {
      const payload = {
        title: 'Task Overdue Reminder',
        projectId: task.projectId,
        message: `The task "${task.title}" is overdue! Please take action.`,
      };
      const user = await User.findById(task.assignee);

      if (user) {
        await pushNotificationToUser(user._id, payload);
      } else {
        console.log(`No assignee found for task "${task.title}"`);
      }
    }
  } catch (error) {
    console.error('Error in cron job:', error);
  }
});
