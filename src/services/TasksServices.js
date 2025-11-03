import connectDB from '../config/db.js';
import Tasks from '../models/Tasks.js';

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

  async getTasksByProjectId(projectId) {
    const tasks = await Tasks.find({ projectId: projectId });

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

