import { findUserById } from "../DAO/user.dao.js";
import { AppError } from "../utils/AppError.js";
import { verifyAccessToken } from "../utils/jwt.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * Requires a valid bearer access token and attaches its token payload to the request.
 * @returns Continues request processing after authentication succeeds.
 * @throws {AppError} With status 401 when authentication fails.
 */
export const requireAuth = asyncHandler(async function requireAuth(req, res, next) {
  const authorization = req.get("authorization");
  const [ scheme, token ] = authorization?.split(" ") ?? [];
  if (scheme !== "Bearer" || !token) {
    throw new AppError(401, "Authentication required");
  }

  const payload = verifyAccessToken(token);
  if (!payload) {
    throw new AppError(401, "Authentication required");
  }

  req.user = payload;
  next();
});


/**
 * Requires a valid bearer access token for an organization and attaches its token payload to the request.
 * @returns Continues request processing after authentication succeeds.
 * @throws {AppError} With status 401 when authentication fails.
 */
export const requireOrganizationAuth = asyncHandler(async function requireOrganizationAuth(req, res, next) {
  const authorization = req.get("authorization");
  const [ scheme, token ] = authorization?.split(" ") ?? [];
  if (scheme !== "Bearer" || !token) {
    throw new AppError(401, "Authentication required");
  }

  const payload = verifyAccessToken(token);
  if (!payload) {
    throw new AppError(401, "Authentication required");
  }

  if (payload?.role !== "organization") {
    throw new AppError(403, "Forbidden");
  }

  req.organization = payload;
  next();
});
