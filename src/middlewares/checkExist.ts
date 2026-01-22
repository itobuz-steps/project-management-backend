import type { Request, Response, NextFunction } from 'express';
import type { Model, Document } from 'mongoose';

export default function checkExist<T extends Document>(model: Model<T>) {
  return async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const id = req.params.id;

      if (!id) {
        res.status(400);
        throw new Error('ID must not be empty');
      }

      const result = await model.findOne({ _id: id });

      if (!result) {
        res.status(404);
        throw new Error('ID not found: ' + req.originalUrl);
      }

      next();
    } catch (error) {
      console.error(error);
      res.status(404);
      next(new Error('ID not found'));
    }
  };
}
