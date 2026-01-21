import { Types } from 'mongoose';
import Project from '../models/Project.ts';
import Sprint from '../models/Sprint.ts';
import Tasks from '../models/Tasks.ts';
import type { ITask, TaskDocument } from '../models/Tasks.ts';
import User from '../models/User.ts';
import type { UserDocument } from '../models/User.ts';
import type { PushNotificationPayload } from '../services/pushNotificationService.ts';
import { pushNotificationToUser } from './pushNotificationService.ts';
import { sendEmailNotification } from './emailNotificationService.ts';

type ObjectIdLike = string | Types.ObjectId;

class TasksService {
  async createTask(
    userId: ObjectIdLike,
    task: Omit<ITask, 'reporter' | 'key'>
  ): Promise<{ newTask: TaskDocument; userId: ObjectIdLike }> {
    const project = await Project.findOne({
      _id: task.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    const newTask = new Tasks({
      ...task,
      reporter: userId,
      key: `${project.prefix}-${project.lastKey + 1}`,
    });

    project.lastKey += 1;

    await newTask.save();
    await project.save();

    return { newTask, userId };
  }

  async getAllTasks(userId: ObjectIdLike): Promise<TaskDocument[]> {
    return Tasks.find({ assignee: userId }).populate('projectId', 'name');
  }

  async getTasksByProjectId(
    userId: ObjectIdLike,
    projectId: ObjectIdLike,
    filter?: string,
    searchInput = ''
  ): Promise<TaskDocument[]> {
    const query: Record<string, unknown> = {};

    if (!filter) {
      query.$or = [
        { title: { $regex: searchInput, $options: 'i' } },
        { description: { $regex: searchInput, $options: 'i' } },
        { key: { $regex: searchInput, $options: 'i' } },
      ];
    } else {
      switch (filter.toLowerCase()) {
        case 'priority':
          query.priority = searchInput;
          break;
        case 'status':
          query.status = searchInput;
          break;
        case 'tags':
          query.tags = { $in: [new RegExp(searchInput, 'i')] };
          break;
        case 'assignee':
          query.assignee = searchInput;
          break;
      }
    }

    const project = await Project.findOne({
      _id: projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    query.projectId = projectId;

    const subTaskIds = await Tasks.distinct('subTask', { projectId });
    if (subTaskIds.length) {
      query._id = { $nin: subTaskIds };
    }

    return Tasks.find(query);
  }

  async getTaskById(
    userId: ObjectIdLike,
    taskId: ObjectIdLike
  ): Promise<TaskDocument> {
    const task = await Tasks.findById(taskId);
    if (!task) {
      throw new Error('Task not found');
    }

    const project = await Project.findOne({
      _id: task.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return task;
  }

  async updateTask(
    userId: ObjectIdLike,
    taskId: ObjectIdLike,
    taskUpdate: Partial<ITask>
  ): Promise<TaskDocument | null> {
    const task = await Tasks.findById(taskId);
    if (!task) {
      throw new Error('Task not found');
    }

    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const project = await Project.findOne({
      _id: task.projectId,
      'members.user': userId,
    });
    if (!project) {
      throw new Error('Unauthorized');
    }

    const updatedTask = await Tasks.findByIdAndUpdate(taskId, taskUpdate, {
      new: true,
    });

    if (!updatedTask) return null;

    const payload = {
      title: `Task ${updatedTask.key} of ${project.name} has been updated by ${user.name}`,
      message: `Task ${updatedTask.title} Updated`,
      taskId: updatedTask._id as Types.ObjectId,
      projectId: updatedTask.projectId as Types.ObjectId,
      profileImage: user.profileImage,
    };

    const assigneeId = updatedTask.assignee;
    const reporterId = updatedTask.reporter;

    if (assigneeId && assigneeId.toString() !== reporterId.toString()) {
      pushNotificationToUser(assigneeId, payload);
      pushNotificationToUser(reporterId, payload);
      sendEmailNotification(assigneeId, payload);
      sendEmailNotification(reporterId, payload);
    } else {
      pushNotificationToUser(reporterId, payload);
      sendEmailNotification(reporterId, payload);
    }

    return updatedTask;
  }

  async deleteTask(
    userId: ObjectIdLike,
    taskId: ObjectIdLike
  ): Promise<TaskDocument | null> {
    const task = await Tasks.findById(taskId);
    if (!task) {
      throw new Error('Task not found');
    }

    const project = await Project.findOne({
      _id: task.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    const deletedTask = await Tasks.findByIdAndDelete(taskId);

    await Sprint.findOneAndUpdate(
      { tasks: taskId },
      { $pull: { tasks: taskId } }
    );

    await pushNotificationToUser(userId, {
      title: `Task "${task.key}" has been deleted`,
    });

    return deletedTask;
  }

  async getUserById(userId: ObjectIdLike): Promise<UserDocument> {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async getUsersByIds(userIds: ObjectIdLike[]): Promise<UserDocument[]> {
    return User.find({ _id: { $in: userIds } }, 'name email profileImage');
  }

  async taskOfProjectId(
    userId: ObjectIdLike,
    projectId: ObjectIdLike
  ): Promise<TaskDocument[]> {
    const project = await Project.findOne({
      _id: projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return Tasks.find({ projectId });
  }
}

export default TasksService;
