import Project from '../models/Project.js';
import Tasks from '../models/Tasks.js';
import User from '../models/User.js';

export default class TasksService {
  async createTask(
    userId,
    {
      projectId,
      title,
      description,
      type,
      key,
      status,
      priority,
      tags,
      dueDate,
      assignee,
    }
  ) {
    const task = new Tasks({
      projectId,
      title,
      description,
      type,
      key,
      status,
      priority,
      tags,
      dueDate,
      reporter: userId,
      assignee,
    });

    await task.save();

    return task;
  }

  async getAllTasks(userId) {
    const tasks = await Tasks.find({ assignee: userId });

    return tasks;
  }

  async getTasksByProjectId(userId, projectId) {
    const project = await Project.find({ _id: projectId, members: userId });

    if (!project) {
      throw new Error('Unauthorised');
    }

    const tasks = await Tasks.find({ projectId: projectId });

    return tasks;
  }

  async getTaskById(userId, taskId) {
    const task = await Tasks.findOne({ _id: taskId });

    const project = await Project.find({
      _id: task.projectId,
      members: userId,
    });

    if (!project) {
      throw new Error('Unauthorised');
    }

    return task;
  }

  async updateTask(userId, taskId, taskUpdate = {}) {
    const task = await Tasks.findById(taskId);

    const project = await Project.find({
      _id: task.projectId,
      members: userId,
    });

    if (!project) {
      throw new Error('Unauthorised');
    }

    const updatedTask = await Tasks.findByIdAndUpdate(taskId, taskUpdate, {
      new: true,
    });

    return updatedTask;
  }

  async deleteTask(userId, taskId) {
    const task = await Tasks.findById(taskId);

    const project = await Project.find({
      _id: task.projectId,
      members: userId,
    });

    if (!project) {
      throw new Error('Unauthorised');
    }
    const deletedTask = await Tasks.findByIdAndDelete(taskId, {
      new: true,
    });

    return deletedTask;
  }

  async getUserById(userId) {
    const user = await User.findById(userId);

    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }
}
