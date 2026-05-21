/**
 * Error Handling Middleware for GridChain
 * Catches and handles all errors consistently
 */
const errorMiddleware = (error, req, res, next) => {
  console.error('Error:', error);

  const status = error.status || 500;
  const message = error.message || 'Internal Server Error';

  res.status(status).json({
    success: false,
    message,
    error: process.env.NODE_ENV === 'development' ? error : {},
  });
};

module.exports = errorMiddleware;
