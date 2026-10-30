import mongoose from "mongoose";
import { config } from "./env.js";

/**
 * Connects Mongoose to the configured MongoDB instance.
 * @returns Resolves after the connection is established.
 * @throws {Error} If MongoDB cannot be reached.
 */
export async function connectDB() {
  await mongoose.connect(config.mongoUri);
  console.info("Connected to MongoDB");
}
