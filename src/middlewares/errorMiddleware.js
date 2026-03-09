/**
 * Global Error Handler Middleware
 * Captures all thrown errors in the application and returns a consistent JSON response.
 */
function errorMiddleware(err, req, res, next) {
  console.error(`[Error] ${err.message}`);
  console.error(err.stack);

  // Default to 500 if no status code is set
  const status = err.statusCode || 500;
  
  // Custom error message or generic internal server error
  const message = err.isOperational ? err.message : 'Internal Server Error';

  res.status(status).json({
    success: false,
    error: {
      message: message,
      status: status
    }
  });
}

/**
 * Utility error class to easily throw operational errors with HTTP status codes.
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = {
  errorMiddleware,
  AppError
};
