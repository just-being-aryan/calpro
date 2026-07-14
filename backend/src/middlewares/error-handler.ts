import type { NextFunction, Request, Response } from 'express';
import { logger } from '../lib/logger.js';

export class AppError extends Error {
  constructor(
    public readonly statusCode: number,
    message: string,
    public readonly errorCode: string = 'INTERNAL_ERROR',
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
    errorCode: 'NOT_FOUND',
  });
}

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  const isAppError = err instanceof AppError;
  const statusCode = isAppError ? err.statusCode : 500;
  const message = isAppError ? err.message : 'Internal server error';
  const errorCode = isAppError ? err.errorCode : 'INTERNAL_ERROR';

  if (!isAppError) {
    logger.error(err.stack ?? err.message);
  }

  res.status(statusCode).json({ success: false, message, errorCode });
}
