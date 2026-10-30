/**
 * Forwards rejected async route handlers to Express error middleware.
 * @param handler - Async Express handler.
 * @returns Express-compatible handler.
 */
export function asyncHandler(handler) {
  return function wrappedHandler(req, res, next) {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}
