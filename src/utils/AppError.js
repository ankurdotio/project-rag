/**
 * Represents an expected HTTP error handled by the centralized middleware.
 */
export class AppError extends Error {
  /**
   * Creates an operational HTTP error.
   * @param statusCode - HTTP status code.
   * @param message - Safe message returned to the client.
   * @param errors - Field-level errors, defaulting to an empty array.
   */
  constructor(statusCode, message, errors = []) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;
    Error.captureStackTrace?.(this, this.constructor);
  }
}
