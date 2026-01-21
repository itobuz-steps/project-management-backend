import type { Request, Response, NextFunction } from 'express';
import SprintService from '../services/SprintService.ts';

export default class SprintController {
  private sprintService: SprintService;

  constructor(sprintService: SprintService) {
    this.sprintService = sprintService;
  }

  getAllSprints = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      let result;
      if (req.query?.projectId) {
        result = await this.sprintService.getSprintByProjectId(
          req.user._id,
          req.query.projectId as string
        );
      } else {
        result = await this.sprintService.getAllSprint();
      }

      res.json({ success: true, result });
    } catch (error) {
      next(error);
    }
  };

  getSprintById = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const sprintId = req.params.id;
      if (!sprintId || Array.isArray(sprintId)) {
        res.status(400);
        return next(new Error('Invalid Sprint ID'));
      }
      const sprint = await this.sprintService.getSprintById(
        req.user._id,
        sprintId
      );

      if (!sprint) {
        res.status(404);
        return next(new Error('Sprint by given ID not found'));
      }

      res.json({
        success: true,
        result: sprint,
      });
    } catch (error) {
      res.status(404);
      next(new Error('Sprint by given ID not found'));
    }
  };

  updateSprint = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const sprintId = req.params.id;
      if (!sprintId || Array.isArray(sprintId)) {
        res.status(400);
        return next(new Error('Invalid Sprint ID'));
      }
      const sprint = await this.sprintService.updateSprint(
        req.user._id,
        sprintId,
        req.body
      );

      res.json({
        success: true,
        result: sprint,
        message: 'Sprint updated successfully',
      });
    } catch (error) {
      res.status(400);
      next(error);
    }
  };

  addTasksIntoSprint = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const sprintId = req.params.id;
      if (!sprintId || Array.isArray(sprintId)) {
        res.status(400);
        return next(new Error('Invalid Sprint ID'));
      }
      const sprint = await this.sprintService.addTasksIntoSprint(
        req.user._id,
        sprintId,
        req.body.tasks
      );

      res.json({
        success: true,
        result: sprint,
        message: 'Tasks added into sprint successfully',
      });
    } catch (error) {
      res.status(400);
      next(error);
    }
  };

  removeTaskFromSprint = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const sprintId = req.params.id;
      if (!sprintId || Array.isArray(sprintId)) {
        res.status(400);
        return next(new Error('Invalid Sprint ID'));
      }
      const sprint = await this.sprintService.removeTaskFromSprint(
        req.user._id,
        sprintId,
        req.body.task
      );

      res.json({
        success: true,
        result: sprint,
        message: 'Sprint tasks updated successfully',
      });
    } catch (error) {
      res.status(400);
      next(error);
    }
  };

  deleteSprint = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const sprintId = req.params.id;
      if (!sprintId || Array.isArray(sprintId)) {
        res.status(400);
        return next(new Error('Invalid Sprint ID'));
      }
      const sprint = await this.sprintService.deleteSprint(
        req.user._id,
        sprintId
      );
      if (!sprint) {
        res.status(404);
        return next(new Error('Sprint by given ID not found'));
      }

      res.json({
        success: true,
        result: sprint,
        message: 'Sprint successfully deleted',
      });
    } catch (error) {
      res.status(404);
      next(new Error('Sprint by given ID not found'));
    }
  };

  createSprint = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const sprint = await this.sprintService.createSprint(
        req.user._id,
        req.body
      );

      res.json({
        success: true,
        result: sprint,
        message: 'Sprint created successfully',
      });
    } catch (error) {
      res.status(400);
      next(error);
    }
  };
}
