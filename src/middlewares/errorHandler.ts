import { ValidationError } from 'yup';
import type { Request, Response, NextFunction } from 'express';

export default function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error(err);

  if (res.statusCode < 400) {
    res.status(500);
  }

  if (err instanceof ValidationError) {
    console.error(err);
    res.json({
      success: false,
      message: err.errors.join(', '),
    });
  } else {
    res.json({ success: false, message: err.message });
  }
}