import app from "./app.js";
import { connectDB } from "./config/db.js";
import { config } from "./config/env.js";

/**
 * Connects to MongoDB before starting the HTTP server.
 * @returns Resolves once the server is listening.
 * @throws {Error} If database connection or server startup fails.
 */
async function startServer() {
  await connectDB();
  app.listen(config.port, () => {
    console.info(`Server listening on port ${config.port}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exitCode = 1;
});
