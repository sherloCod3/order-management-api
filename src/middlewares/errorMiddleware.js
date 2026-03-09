// Handler global para envio padronizado de erros
function errorMiddleware(err, req, res, next) {
  console.error(`[Erro] ${err.message}`);
  console.error(err.stack);

  const status = err.statusCode || 500;
  const message = err.isOperational ? err.message : 'Erro Interno no Servidor';

  res.status(status).json({
    success: false,
    error: {
      message: message,
      status: status
    }
  });
}

// Classe para padronizar custom errors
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
