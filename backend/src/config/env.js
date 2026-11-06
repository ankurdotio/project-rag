import "dotenv/config";

const allowedEnvironments = new Set([ "development", "test", "production" ]);

/**
 * Reads a required environment variable.
 * @param name - Environment variable name.
 * @returns A non-empty environment variable.
 * @throws {Error} If the variable is missing or empty.
 */
function required(name) {
  const value = process.env[ name ]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

/**
 * Reads and validates the server configuration.
 * @returns Frozen server configuration.
 * @throws {Error} If a required value or configuration constraint is invalid.
 */
function loadConfig() {
  const mongoUri = required("MONGODB_URI");
  const port = Number(process.env.PORT ?? 3000);
  const nodeEnv = process.env.NODE_ENV ?? "development";
  const accessTokenSecret = required("ACCESS_TOKEN_SECRET");
  const refreshTokenSecret = required("REFRESH_TOKEN_SECRET");
  const COHERE_API_KEY = required("COHERE_API_KEY")
  const GROQ_API_KEY = required("GROQ_API_KEY")
  const AWS_ACCESS_KEY_ID = required("AWS_ACCESS_KEY_ID");
  const AWS_SECRET_ACCESS_KEY = required("AWS_SECRET_ACCESS_KEY");
  const AWS_REGION = required("AWS_REGION");
  const AWS_S3_BUCKET = required("AWS_S3_BUCKET");

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }
  if (!allowedEnvironments.has(nodeEnv)) {
    throw new Error("NODE_ENV must be development, test, or production");
  }
  if (accessTokenSecret.length < 32 || refreshTokenSecret.length < 32) {
    throw new Error("JWT secrets must be at least 32 characters long");
  }
  if (accessTokenSecret === refreshTokenSecret) {
    throw new Error("ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET must differ");
  }

  return Object.freeze({
    mongoUri,
    port,
    nodeEnv,
    accessTokenSecret,
    refreshTokenSecret,
    COHERE_API_KEY,
    GROQ_API_KEY,
    AWS_ACCESS_KEY_ID,
    AWS_SECRET_ACCESS_KEY,
    AWS_REGION,
    AWS_S3_BUCKET,
  });
}

export const config = loadConfig();
