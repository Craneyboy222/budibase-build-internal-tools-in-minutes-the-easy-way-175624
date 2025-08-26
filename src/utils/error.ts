export class ApplicationError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
  }
}

export class NotFoundError extends ApplicationError {
  constructor(message = 'Resource not found') {
    super(message, 404);
  }
}

export class ValidationError extends ApplicationError {
  constructor(message = 'Validation failed') {
    super(message, 400);
  }
}