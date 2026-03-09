const jwt = require('jsonwebtoken');
const { AppError } = require('./errorMiddleware');

/**
 * Middleware to verify JWT tokens.
 * Secures routes that require authentication.
 */
function protect(req, res, next) {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('Not authorized to access this route. Please provide a token.', 401));
  }

  try {
    const secret = process.env.JWT_SECRET || 'fallback-secret-key';
    const decoded = jwt.verify(token, secret);
    req.user = decoded;
    next();
  } catch (error) {
    return next(new AppError('Invalid or expired token.', 401));
  }
}

module.exports = { protect };
