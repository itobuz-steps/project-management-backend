import CustomError from './CustomError.js';

export class BadRequestError extends CustomError {
  constructor(message = 'Bad Request') {
    super(message, 400);
  }
}

export class NotAuthenticatedError extends CustomError {
  constructor(message = 'Not authenticated') {
    super(message, 401);
  }
}

export class ForbiddenError extends CustomError {
  constructor(message = 'Not allowed to access the requested resource') {
    super(message, 403);
  }
}

export class NotFoundError extends CustomError {
  constructor(message = 'The requested resource is not found') {
    super(message, 404);
  }
}

export class ConflictError extends CustomError {
  constructor(message = 'Resource already exist') {
    super(message, 409);
  }
}
