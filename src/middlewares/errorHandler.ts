import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger.ts';
import { NODE_ENV } from '../config/app.config.ts';

interface CustomError extends Error {
  statusCode?: number;
  status?: number;
  code?: string;
  isOperational?: boolean;
}

export const errorHandler = (
  err: CustomError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  // Determine status code
  const statusCode = err.statusCode || err.status || 500;

  // Log error with full context
  const errorDetails = {
    message: err.message,
    stack: err.stack,
    statusCode,
    path: req.path,
    method: req.method,
    ip: req.ip,
    userAgent: req.get('user-agent'),
    body: req.body,
    query: req.query,
    params: req.params,
    timestamp: new Date().toISOString(),
  };

  // Log error based on severity
  if (statusCode >= 500) {
    logger.error('Server Error', errorDetails);
  } else {
    logger.warn('Client Error', errorDetails);
  }

  // Send error response
  const response: { success: boolean; error: string; stack?: string; details?: any } = {
    success: false,
    error: err.message || 'Internal Server Error',
  };

  // Include stack trace in development mode
  if (NODE_ENV !== 'production') {
    response.stack = err.stack;
    if (err.code) {
      response.details = { code: err.code };
    }
  }

  res.status(statusCode).json(response);
};

export default errorHandler;

