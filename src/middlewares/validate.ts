import type { Request, Response, NextFunction } from 'express';
import type { AnySchema } from 'yup';

export default function validate(schema: AnySchema) {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.body) {
        throw new Error('Request body missing');
      }

      // Validate and assign the validated body back to the request
      req.body = await schema.validate(req.body, { abortEarly: false });

      next();
    } catch (err) {
      res.status(400).json({
        error: err instanceof Error ? err.message : 'Validation error',
      });
    }
  };
}
