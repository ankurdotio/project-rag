import { findUserById } from "../DAO/user.dao.js";
import { AppError } from "../utils/AppError.js";
import { verifyAccessToken } from "../utils/jwt.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * Requires a valid bearer access token and attaches its user to the request.
 * @returns Continues request processing after authentication succeeds.
 * @throws {AppError} With status 401 when authentication fails.
 */
export const requireAuth = asyncHandler(async function requireAuth(req, res, next) {
  const authorization = req.get("authorization");
  const [scheme, token] = authorization?.split(" ") ?? [];
  if (scheme !== "Bearer" || !token) {
    throw new AppError(401, "Authentication required");
  }

  const payload = verifyAccessToken(token);
  const user = await findUserById(payload.id);
  if (!user) {
    throw new AppError(401, "Authentication required");
  }

  req.user = user;
  next();
});
