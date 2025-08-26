/* Error types */

/**
 * Represents a standard error in the system.
 */
export class StandardError extends Error {
  public readonly code: string;

  constructor(message: string, code: string) {
    super(message);
    this.code = code;
    this.name = "StandardError";
  }
}

/**
 * Represents an API error.
 */
export class ApiError extends StandardError {
  public readonly status: number;

  constructor(message: string, code: string, status: number) {
    super(message, code);
    this.status = status;
    this.name = "ApiError";
  }
}

/**
 * Represents a validation error.
 */
export class ValidationError extends StandardError {
  public readonly fieldErrors: ValidationError[];

  constructor(message: string, fieldErrors: ValidationError[]) {
    super(message, 'VALIDATION_ERROR');
    this.fieldErrors = fieldErrors;
    this.name = "ValidationError";
  }
}