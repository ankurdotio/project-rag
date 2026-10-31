import jwt from "jsonwebtoken";
import { config } from "../config/env.js";

/**
 * Creates a short-lived access token.
 * @param data - Token subject
 * @returns Signed access token.
 * @throws {Error} If signing fails.
 */
export function signAccessToken(data) {
  return jwt.sign(
    data,
    config.accessTokenSecret,
    { expiresIn: "15m" },
  );
}

/**
 * Creates a seven-day refresh token.
 * @param data - Token subject.
 * @returns Signed refresh token.
 * @throws {Error} If signing fails.
 */
export function signRefreshToken(data) {
  return jwt.sign(
    data,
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
