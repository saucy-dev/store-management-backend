// middleware/errorMiddleware.js
// Global error handling middleware for the Express application

/**
 * Global Error Handler
 * Catches any errors that are passed via next(error) in controllers.
 * Sends a consistent JSON error response to the client.
 *
 * @param {Error} err   - The error object
 * @param {Object} req  - Express request object
 * @param {Object} res  - Express response object
 * @param {Function} next - Express next middleware function
 */
const errorHandler = (err, req, res, next) => {
  // Log the error stack trace for debugging (server-side only)
  console.error("─── ERROR ───");
  console.error(err.stack);

  // Determine the status code (default to 500 if not set)
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    // Include stack trace only in development mode
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
};

module.exports = errorHandler;
