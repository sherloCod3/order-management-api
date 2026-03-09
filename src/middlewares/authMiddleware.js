const jwt = require('jsonwebtoken');
const { AppError } = require('./errorMiddleware');

// Verifica token JWT
function protect(req, res, next) {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return next(new AppError('Forneça um token JWT', 401));
  }

  try {
    const secret = process.env.JWT_SECRET || 'fallback-secret-key';
    const decoded = jwt.verify(token, secret);
    req.user = decoded; 
    next();
  } catch (error) {
    return next(new AppError('Token inválido ou expirado', 401));
  }
}

module.exports = { protect };
