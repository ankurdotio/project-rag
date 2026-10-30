import { AppError } from "../utils/AppError.js";
import { config } from "../config/env.js";

/**
 * Converts application, database, and token errors to the shared failure envelope.
 * @param error - Error passed through Express.
 * @param req - Express request.
 * @param res - Express response.
 * @param next - Express next function.
 * @returns Failure response, or forwards if headers were sent.
 */
export function errorMiddleware(error, req, res, next) {
  if (res.headersSent) {
    next(error);
    return;
  }

  let statusCode = 500;
  let message = "Internal server error";
  let errors = [];
  let stack;

  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
    errors = error.errors;
    stack = error.stack;
  } else if (error?.code === 11000) {
    const field = Object.keys(error.keyValue ?? {})[0] ?? "unknown";
    statusCode = 409;
    message = "Duplicate value";
    errors = [{ field, message: `${field} already exists` }];
  } else if (error?.name === "CastError") {
    statusCode = 400;
    message = "Invalid value";
    errors = [{ field: error.path ?? "unknown", message: "Invalid value" }];
  } else if (
    error?.name === "JsonWebTokenError" ||
    error?.name === "TokenExpiredError"
  ) {
    statusCode = 401;
    message = "Invalid or expired token";
  } else {
    console.error("Unhandled request error:", error);
  }

  const response = { success: false, message, errors };
  if (config.nodeEnv !== "production" && (stack ?? error?.stack)) {
    response.stack = stack ?? error.stack;
  }

  return res.status(statusCode).json(response);
}
