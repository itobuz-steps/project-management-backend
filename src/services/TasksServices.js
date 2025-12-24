import Project from '../models/Project.js';
import Sprint from '../models/Sprint.js';
import Tasks from '../models/Tasks.js';
import User from '../models/User.js';
import { pushNotificationToUser } from '../services/pushNotificationService.js';
export default class TasksService {
  async createTask(userId, task) {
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
      key: project.prefix + '-' + (project.lastKey + 1),
    });

    project.lastKey = project.lastKey + 1;

    await newTask.save();
    await project.save();

    return { newTask, userId: userId };
  }

  async getAllTasks(userId) {
    const tasks = await Tasks.find({ assignee: userId });

    return tasks;
  }

  async getTasksByProjectId(userId, projectId, filter, searchInput) {
    let query = {};
    if (!filter) {
      query = {
        $or: [
          { title: { $regex: searchInput, $options: 'i' } },
          { description: { $regex: searchInput, $options: 'i' } },
        ],
      };
    } else {
      switch (filter.toLowerCase()) {
        case 'priority': {
          query = {
            priority: searchInput,
          };
          break;
        }
        case 'status': {
          query = {
            status: searchInput,
          };
          break;
        }
        case 'tags': {
          query = {
            tags: { $in: [new RegExp(searchInput, 'i')] },
          };
          break;
        }
        case 'assignee': {
          query = {
            assignee: searchInput,
          };
          break;
        }
      }
    }

    const project = await Project.find({
      _id: projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    query.projectId = projectId;

    const subTaskIds = await Tasks.distinct('subTask', {
      projectId,
    });

    if (subTaskIds.length) {
      query._id = { $nin: subTaskIds };
    }
    const tasks = await Tasks.find(query);

    return tasks;
  }

  async getTaskById(userId, taskId) {
    const task = await Tasks.findOne({ _id: taskId });

    const project = await Project.find({
      _id: task.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    return task;
  }

  // async updateTask(userId, taskId, taskUpdate = {}) {
  //   const task = await Tasks.findById(taskId);
  //   const user = await User.findById(userId);

  //   const project = await Project.find({
  //     _id: task.projectId,
  //     'members.user': userId,
  //   });

  //   if (!project) {
  //     throw new Error('Unauthorized');
  //   }

  //   const updatedTask = await Tasks.findByIdAndUpdate(taskId, taskUpdate, {
  //     new: true,
  //   });

  //   const payload = {
  //     title: `Task "${updatedTask.title}" has been updated by <span style="color:var(--color-primary-600)">${user.name}</span>`,
  //     message: 'Task Updated',
  //     projectId: task.projectId,
  //   };

  //   await pushNotificationToUser(userId, payload);

  //   return { updatedTask, userId: userId };
  // }

  async updateTask(userId, taskId, taskUpdate = {}) {
    try {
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

    const payload = {
      title: `Task ${updatedTask.title} has been updated by <span style="color:var(--color-primary-600)">${user.name}</span>`,
      message: 'Task Updated',
      projectId: task.projectId,
      profileImage: user.profileImage,
    };
    const assigneeId = updatedTask.assignee;

    console.log('assignee', assigneeId);

    if (assigneeId) {
      await pushNotificationToUser(assigneeId, payload);
    }
      const parentTask = await Tasks.find({ subTask: task._id });

      let canAddSubtask = false;

      if (task.type === 'story') {
        canAddSubtask = true;
      }

      if (
        (task.type === 'task' || task.type === 'bug') &&
        (!parentTask || parentTask.type === 'story')
      ) {
        canAddSubtask = true;
      }

      if (!canAddSubtask) {
        throw new Error('Cannot add subtask: Invalid task type or parent task');
      }

      const updatedTask = await Tasks.findByIdAndUpdate(taskId, taskUpdate, {
        new: true,
      });

      const payload = {
        title: `Task "${updatedTask.title}" has been updated by <span style="color:var(--color-primary-600)">${user.name}</span>`,
        message: 'Task Updated',
        projectId: task.projectId,
      };

      await pushNotificationToUser(userId, payload);

      return { updatedTask, userId: userId };
    } catch (err) {
      throw new Error(err.message);
    }
  }

  async deleteTask(userId, taskId) {
    const task = await Tasks.findById(taskId);

    const project = await Project.find({
      _id: task.projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    const deletedTask = await Tasks.findByIdAndDelete(taskId, {
      new: true,
    });

    const sprintWithDeletedTask = await Sprint.findOne({ tasks: taskId });
    console.log(sprintWithDeletedTask);
    await Sprint.findByIdAndUpdate(sprintWithDeletedTask?._id, {
      $pull: { tasks: taskId },
    });

    const payload = {
      title: `Task "${task.key}" has been deleted by ${userId}`,
    };

    await pushNotificationToUser(userId, payload);

    return deletedTask;
  }

  async getUserById(userId) {
    const user = await User.findById(userId);

    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async getUsersByIds(userIds) {
    const users = await User.find(
      { _id: { $in: userIds } },
      'name email profileImage'
    );

    return users;
  }

  async taskOfProjectId(userId, projectId) {
    const project = await Project.find({
      _id: projectId,
      'members.user': userId,
    });

    if (!project) {
      throw new Error('Unauthorized');
    }

    const tasks = await Tasks.find({ projectId: projectId });
    return tasks;
  }
}
