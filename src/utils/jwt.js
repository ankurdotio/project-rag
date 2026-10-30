import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

/**
 * Creates a short-lived access token.
 * @param user - Token subject containing the user ID and email.
 * @returns Signed access token.
 * @throws {Error} If signing fails.
 */
export function signAccessToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    config.accessTokenSecret,
    { expiresIn: "15m" },
  );
}

/**
 * Creates a seven-day refresh token.
 * @param user - Token subject containing the user ID and email.
 * @returns Signed refresh token.
 * @throws {Error} If signing fails.
 */
export function signRefreshToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email },
    config.refreshTokenSecret,
    { expiresIn: "7d" },
  );
}

/**
 * Verifies an access token.
 * @param token - Signed access token.
 * @returns Verified token payload.
 * @throws {Error} If the token is invalid or expired.
 */
export function verifyAccessToken(token) {
  return jwt.verify(token, config.accessTokenSecret);
}

/**
 * Verifies a refresh token.
 * @param token - Signed refresh token.
 * @returns Verified token payload.
 * @throws {Error} If the token is invalid or expired.
 */
export function verifyRefreshToken(token) {
  return jwt.verify(token, config.refreshTokenSecret);
}
