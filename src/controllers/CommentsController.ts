import type { Request, Response, NextFunction } from 'express';
import type { UserDocument } from '../models/User.ts';
import CommentsService from '../services/CommentsService.js';

interface AuthenticatedRequest extends Request {
  user: UserDocument;
  file?: { filename: string };
}

export default class CommentsController {
  private commentsService: CommentsService;

  constructor(commentsService: CommentsService) {
    this.commentsService = commentsService;
  }

  getCommentsByTasksId = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      let result;

      if (req.query?.taskId) {
        result = await this.commentsService.getCommentsByTasksId(
          req.user._id,
          req.query.taskId as string
        );
      } else {
        return next(new Error('Task Id is required'));
      }
      res.json({ success: true, result });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };

  updateComments = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const commentUpdate = req.body;

      const result = await this.commentsService.updateComments(
        req.user._id,
        id,
        commentUpdate
      );

      res.json({
        success: true,
        result,
        message: 'comment updated successfully',
      });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };

  deleteComments = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const result = await this.commentsService.deleteComments(
        req.user._id,
        id
      );

      res.json({
        success: true,
        result,
        message: 'Comments Successfully deleted',
      });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };

  createComments = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      console.log(req.file?.filename);
      req.body.attachment = req.file ? req.file.filename : null;
      const comments = await this.commentsService.createComments(
        req.user._id,
        req.body
      );

      res.json({
        success: true,
        result: comments,
        message: 'Comments created successfully',
      });
    } catch (error) {
      res.status(404);
      next(error);
    }
  };
}
