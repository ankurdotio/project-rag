import { AppError } from "../utils/AppError.js";

/**
 * Forwards unmatched routes to the centralized error middleware.
 * @param req - Express request.
 * @param res - Express response.
 * @param next - Express next function.
 * @returns Forwards a 404 error.
 * @throws {AppError} Always with status 404.
 */
export function notFound(req, res, next) {
  next(new AppError(404, "Route not found"));
}
