import UserModel from "../models/user.model.js";

/**
 * Creates and persists a user.
 * @param userData - User fields to persist.
 * @returns The saved user document.
 * @throws {Error} If validation or persistence fails.
 */
export async function createUser(userData) {
  const user = new UserModel(userData);
  return user.save();
}

/**
 * Finds a user by normalized email, including credentials for authentication.
 * @param email - Normalized email address.
 * @returns Matching user or null.
 * @throws {Error} If the database query fails.
 */
export async function findUserByEmail(email) {
  return UserModel.findOne({ email }).select("+password +refreshToken");
}

/**
 * Finds a user by ID without selecting private credentials.
 * @param id - User identifier.
 * @returns Matching user or null.
 * @throws {Error} If the database query fails.
 */
export async function findUserById(id) {
  return UserModel.findById(id);
}

/**
 * Finds a user by ID with the persisted refresh token selected.
 * @param id - User identifier.
 * @returns Matching user or null.
 * @throws {Error} If the database query fails.
 */
export async function findUserByIdWithRefreshToken(id) {
  return UserModel.findById(id).select("+refreshToken");
}

/**
 * Replaces the persisted refresh token for a user.
 * @param id - User identifier.
 * @param refreshToken - New refresh token.
 * @returns Updated user or null.
 * @throws {Error} If the database update fails.
 */
export async function updateRefreshToken(id, refreshToken) {
  return UserModel.findByIdAndUpdate(
    id,
    { refreshToken },
    { new: true, runValidators: true },
  ).select("+refreshToken");
}

/**
 * Invalidates a user's persisted refresh token.
 * @param id - User identifier.
 * @returns Updated user or null.
 * @throws {Error} If the database update fails.
 */
export async function clearRefreshToken(id) {
  return UserModel.findByIdAndUpdate(
    id,
    { refreshToken: null },
    { new: true },
  ).select("+refreshToken");
}
