const logger = require('../utils/logger');
const config = require('../config/config');

/**
 * Global error handler middleware
 * Handles all errors and sends appropriate responses
 */
const errorHandler = (error, req, res, next) => {
  // Log the error
  logger.logError(error, {
    requestId: req.requestId,
    method: req.method,
    url: req.originalUrl,
    userAgent: req.get('User-Agent'),
    ip: req.ip,
    user: req.user?.id,
  });

  // Default error response
  let statusCode = 500;
  let message = 'Internal Server Error';
  let code = 'INTERNAL_ERROR';
  let details = {};

  // Handle specific error types
  if (error.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Error';
    code = 'VALIDATION_ERROR';
    details = error.details || {};
  } else if (error.name === 'UnauthorizedError' || error.message === 'Unauthorized') {
    statusCode = 401;
    message = 'Authentication required';
    code = 'AUTHENTICATION_ERROR';
  } else if (error.name === 'ForbiddenError' || error.message === 'Forbidden') {
    statusCode = 403;
    message = 'Insufficient permissions';
    code = 'AUTHORIZATION_ERROR';
  } else if (error.name === 'NotFoundError' || error.message === 'Not Found') {
    statusCode = 404;
    message = 'Resource not found';
    code = 'NOT_FOUND';
  } else if (error.name === 'ConflictError') {
    statusCode = 409;
    message = 'Resource conflict';
    code = 'CONFLICT_ERROR';
  } else if (error.name === 'TooManyRequestsError') {
    statusCode = 429;
    message = 'Too many requests';
    code = 'RATE_LIMIT_EXCEEDED';
  } else if (error.code === 'ECONNREFUSED') {
    statusCode = 503;
    message = 'Service unavailable';
    code = 'SERVICE_UNAVAILABLE';
  } else if (error.code === 'ENOTFOUND') {
    statusCode = 502;
    message = 'Bad gateway';
    code = 'BAD_GATEWAY';
  } else if (error.code === 'ETIMEDOUT') {
    statusCode = 504;
    message = 'Gateway timeout';
    code = 'GATEWAY_TIMEOUT';
  }

  // Override with custom error properties if available
  if (error.statusCode) {
    statusCode = error.statusCode;
  }
  if (error.message && error.message !== 'Internal Server Error') {
    message = error.message;
  }
  if (error.code) {
    code = error.code;
  }

  // Prepare error response
  const errorResponse = {
    success: false,
    error: message,
    code,
    timestamp: new Date().toISOString(),
    requestId: req.requestId,
  };

  // Add details in development mode or for validation errors
  if (config.isDevelopment || statusCode === 400) {
    if (Object.keys(details).length > 0) {
      errorResponse.details = details;
    }
    
    // Add stack trace in development
    if (config.isDevelopment && error.stack) {
      errorResponse.stack = error.stack;
    }
  }

  // Send error response
  res.status(statusCode).json(errorResponse);
};

/**
 * 404 Not Found handler
 */
const notFoundHandler = (req, res) => {
  const error = {
    success: false,
    error: 'Route not found',
    code: 'NOT_FOUND',
    path: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString(),
    requestId: req.requestId,
  };

  logger.warn('Route not found', {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    requestId: req.requestId,
  });

  res.status(404).json(error);
};

/**
 * Async error wrapper
 * Wraps async route handlers to catch errors
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * Create custom error
 */
const createError = (message, statusCode = 500, code = 'INTERNAL_ERROR', details = {}) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.code = code;
  error.details = details;
  return error;
};

/**
 * Validation error helper
 */
const validationError = (message, details = {}) => {
  return createError(message, 400, 'VALIDATION_ERROR', details);
};

/**
 * Authentication error helper
 */
const authenticationError = (message = 'Authentication required') => {
  return createError(message, 401, 'AUTHENTICATION_ERROR');
};

/**
 * Authorization error helper
 */
const authorizationError = (message = 'Insufficient permissions') => {
  return createError(message, 403, 'AUTHORIZATION_ERROR');
};

/**
 * Not found error helper
 */
const notFoundError = (message = 'Resource not found') => {
  return createError(message, 404, 'NOT_FOUND');
};

/**
 * Conflict error helper
 */
const conflictError = (message = 'Resource conflict') => {
  return createError(message, 409, 'CONFLICT_ERROR');
};

/**
 * Rate limit error helper
 */
const rateLimitError = (message = 'Too many requests') => {
  return createError(message, 429, 'RATE_LIMIT_EXCEEDED');
};

/**
 * Service unavailable error helper
 */
const serviceUnavailableError = (message = 'Service unavailable') => {
  return createError(message, 503, 'SERVICE_UNAVAILABLE');
};

module.exports = {
  errorHandler,
  notFoundHandler,
  asyncHandler,
  createError,
  validationError,
  authenticationError,
  authorizationError,
  notFoundError,
  conflictError,
  rateLimitError,
  serviceUnavailableError,
};