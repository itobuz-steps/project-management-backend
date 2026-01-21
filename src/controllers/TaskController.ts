import type { Request, Response, NextFunction } from 'express';
import type { UserDocument } from '../models/User.ts';
import TaskService from '../services/TasksServices.ts';

export default class TaskController {
  private taskService: TaskService;

  constructor(taskService: TaskService) {
    this.taskService = taskService;
  }

  getAllTasks = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      let result;
      if (req.query?.projectId) {
        const { filter, searchInput } = req.query;
        result = await this.taskService.getTasksByProjectId(
          req.user._id,
          req.query.projectId as string,
          filter as string,
          searchInput as string
        );
      } else {
        result = await this.taskService.getAllTasks(req.user._id);
      }
      res.json({ success: true, result });
    } catch (error) {
      next(error);
    }
  };

  getallUserTasks = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const result = await this.taskService.getAllTasks(req.user._id);
      res.json({ success: true, result });
    } catch (error) {
      next(error);
    }
  };

  getTaskById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      if (!id || Array.isArray(id)) {
        res.status(400);
        return next(new Error('Invalid Task ID'));
      }
      const result = await this.taskService.getTaskById(req.user._id, id);
      res.json({ success: true, result });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };

  getUserDetailsById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      if (!id || Array.isArray(id)) {
        res.status(400);
        return next(new Error('Invalid User ID'));
      }
      const user = await this.taskService.getUserById(id);

      res.json({
        success: true,
        result: {
          name: user.name,
          email: user.email,
          profileImage: user.profileImage,
        },
      });
    } catch (error) {
      res.status(401);
      next(error);
    }
  };

  createTask = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      req.body.attachments = Array.isArray(req.files)
        ? req.files.map((file) => file.filename)
        : [];
      const task = { ...req.body, parentTask: req.body.parentTask || null };

      console.log(task);
      const result = await this.taskService.createTask(req.user._id, task);

      res.json({
        success: true,
        result,
        message: 'Task created successfully!',
        user: { id: req.user._id, email: req.user.email },
      });
    } catch (error) {
      next(error);
    }
  };

  updateTask = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      if (!id || Array.isArray(id)) {
        res.status(400);
        return next(new Error('Invalid Task ID'));
      }
      const result = await this.taskService.updateTask(
        req.user._id,
        id,
        req.body
      );

      res.json({
        success: true,
        result,
        message: 'Task updated successfully!',
        user: { id: req.user._id, email: req.user.email },
      });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };

  deleteTask = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      if (!id || Array.isArray(id)) {
        res.status(400);
        return next(new Error('Invalid Task ID'));
      }
      const result = await this.taskService.deleteTask(req.user._id, id);

      res.json({
        success: true,
        result,
        message: 'Task deleted successfully!',
        user: { id: req.user._id, email: req.user.email },
      });
    } catch {
      res.status(404);
      next(new Error('Task by given id does not exist'));
    }
  };

  getMultipleUsers = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<Response | void> => {
    try {
      const ids =
        typeof req.query.ids === 'string' ? req.query.ids.split(',') : [];
      if (!ids || ids.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'User IDs are required',
        });
      }

      const users = await this.taskService.getUsersByIds(ids);

      const result = users.map((u) => ({
        _id: u._id,
        name: u.name,
        email: u.email,
        profileImage: u.profileImage,
      }));

      res.json({
        success: true,
        result,
      });
    } catch (error) {
      next(error);
    }
  };

  taskOfProjectId = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      if (!id || Array.isArray(id)) {
        res.status(400);
        return next(new Error('Invalid Task ID'));
      }
      const task = await this.taskService.taskOfProjectId(req.user._id, id);

      res.json({
        success: true,
        result: task,
      });
    } catch (error) {
      res.status(400);
      next(error);
    }
  };
}
