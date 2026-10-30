import { validationResult } from "express-validator";
import { AppError } from "../utils/AppError.js";

/**
 * Sends request validation errors to the centralized error handler.
 * @param req - Express request.
 * @param res - Express response.
 * @param next - Express next function.
 * @returns Continues when validation succeeds.
 * @throws {AppError} With status 422 when fields are invalid.
 */
export function validate(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) {
    next();
    return;
  }

  const fieldErrors = result.array().map((error) => ({
    field: error.path,
    message: error.msg,
  }));
  next(new AppError(422, "Validation failed", fieldErrors));
}
