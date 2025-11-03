import Tasks from '../models/Tasks.js';
import User from '../models/User.js';
import { env } from '../config/config.js';

class TasksService {
  async createTask({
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

  async getTasksById(id) {
    const tasks = await Tasks.findById(id);

    if (!tasks) {
      throw new Error('Task not found');
    }

    return tasks;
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
    await Tasks.findByIdAndDelete({ _id: id });
  }
}
