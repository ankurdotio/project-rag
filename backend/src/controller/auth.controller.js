import {
  clearRefreshToken,
  createUser,
  findUserByEmail,
  findUserById,
  findUserByIdWithRefreshToken,
  updateRefreshToken,
} from "../DAO/user.dao.js";
import { config } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt.js";

const refreshCookieName = "refreshToken";
const refreshCookieOptions = Object.freeze({
  httpOnly: true,
  secure: config.nodeEnv === "production",
  sameSite: "strict",
  maxAge: 7 * 24 * 60 * 60 * 1000,
  path: "/api/v1/auth",
});
const clearCookieOptions = Object.freeze({
  httpOnly: refreshCookieOptions.httpOnly,
  secure: refreshCookieOptions.secure,
  sameSite: refreshCookieOptions.sameSite,
  path: refreshCookieOptions.path,
});

/**
 * Maps a user document to fields safe for public responses.
 * @param user - Mongoose user document.
 * @returns Public user fields only.
 */
function toPublicUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    organization: user.organization,
  };
}

/**
 * Issues and persists an access/refresh token pair, setting the refresh cookie.
 * @param res - Express response.
 * @param user - User document.
 * @returns Access token response data.
 * @throws {AppError} If the user cannot be updated.
 */
async function issueTokenPair(res, user) {
  const tokenSubject = {
    id: user._id.toString(),
    organization: user.organization,
    role: "user"
  };
  const accessToken = signAccessToken(tokenSubject);
  const refreshToken = signRefreshToken(tokenSubject);
  const updatedUser = await updateRefreshToken(tokenSubject.id, refreshToken);
  if (!updatedUser) {
    throw new AppError(404, "User not found");
  }

  res.cookie(refreshCookieName, refreshToken, refreshCookieOptions);
  return { accessToken };
}

/**
 * Registers a user and returns an access token with public user data.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Registration response.
 * @throws {AppError} If the email is already registered.
 */
export const register = asyncHandler(async function register(req, res) {
  const { name, email, password } = req.body;
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new AppError(409, "Email already registered", [
      { field: "email", message: "Email already registered" },
    ]);
  }

  const user = await createUser({ name, email, password, organization: req.organization.id });
  return sendSuccess(res, 201, "Registration successful", {
    user: toPublicUser(user),
  });
});

/**
 * Authenticates credentials and returns an access token with public user data.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Login response.
 * @throws {AppError} With the same 401 response for unknown users or wrong passwords.
 */
export const login = asyncHandler(async function login(req, res) {
  const { email, password } = req.body;
  const user = await findUserByEmail(email);
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError(401, "Invalid credentials");
  }

  const { accessToken } = await issueTokenPair(res, user);
  return sendSuccess(res, 200, "Login successful", {
    user: toPublicUser(user),
    accessToken,
  });
});

/**
 * Verifies and rotates the refresh token stored in the cookie and database.
 * @param req - Express request.
 * @param res - Express response.
 * @returns New access token response.
 * @throws {AppError} If the refresh token is absent, invalid, or revoked.
 */
export const refresh = asyncHandler(async function refresh(req, res) {
  const token = req.cookies?.[ refreshCookieName ];
  if (!token) {
    throw new AppError(401, "Invalid refresh token");
  }

  const payload = verifyRefreshToken(token);
  const user = await findUserByIdWithRefreshToken(payload.id);
  if (!user || user.refreshToken !== token) {
    throw new AppError(401, "Invalid refresh token");
  }

  const { accessToken } = await issueTokenPair(res, user);
  return sendSuccess(res, 200, "Token refreshed", { accessToken });
});

/**
 * Invalidates the refresh token associated with the supplied refresh cookie.
 * @param req - Express request.
 * @param res - Express response.
 * @returns Logout response.
 * @throws {Error} If the database update fails.
 */
export const logout = asyncHandler(async function logout(req, res) {
  res.clearCookie(refreshCookieName, clearCookieOptions);
  const token = req.cookies?.[ refreshCookieName ];
  if (token) {
    const payload = verifyRefreshToken(token);
    const user = await findUserByIdWithRefreshToken(payload.id);
    if (user?.refreshToken === token) {
      await clearRefreshToken(user._id.toString());
    }
  }

  return sendSuccess(res, 200, "Logout successful", {});
});

/**
 * Returns the authenticated user's public profile.
 * @param req - Authenticated request.
 * @param res - Express response.
 * @returns Profile response.
 * @throws {AppError} If authentication middleware did not attach a user.
 */
export const me = asyncHandler(async function me(req, res) {
  if (!req.user) {
    throw new AppError(401, "Authentication required");
  }
  const user = await findUserById(req.user._id.toString());
  if (!user) {
    throw new AppError(401, "Authentication required");
  }
  return sendSuccess(res, 200, "Profile retrieved", {
    user: toPublicUser(user),
  });
});
