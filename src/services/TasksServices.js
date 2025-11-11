import Tasks from '../models/Tasks.js';
import User from '../models/User.js';

export default class TasksService {
  async createTask({
    projectId,
    title,
    description,
    type,
    key,
    status,
    priority,
    tags,
    dueDate,
    reporter,
    assignee,
  }) {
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
      reporter,
      assignee,
    });
    await task.save();

    return task;
  }

  async getAllTasks() {
    const tasks = await Tasks.find();

    return tasks;
  }

  async getTasksByProjectId(projectId) {
    const tasks = await Tasks.find({ projectId: projectId });

    return tasks;
  }

  async getTaskById(id) {
    const task = await Tasks.findById(id);

    return task;
  }

  async updateTask(id, taskUpdate = {}) {
    const task = await Tasks.findById(id);

    for (const [key, value] of Object.entries(taskUpdate)) {
      task[key] = value;
    }
    await task.save();
    return task;
  }

  async deleteTask(id) {
    const task = await Tasks.findByIdAndDelete(id);

    return task;
  }

  async getUserById(userId) {
    const user = await User.findById(userId);

    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }
}
