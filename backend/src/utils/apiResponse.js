/**
 * Sends the standard success response envelope.
 * @param res - Express response.
 * @param statusCode - HTTP status code.
 * @param message - Safe response message.
 * @param data - Response data.
 * @returns The sent response.
 */
export function sendSuccess(res, statusCode, message, data) {
  return res.status(statusCode).json({
    success: true,
    message,
    data: data ?? {},
  });
}
