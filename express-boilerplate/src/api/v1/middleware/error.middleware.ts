import { Request, Response, NextFunction } from 'express';
import logger from '../utils/logger';
import { error as errorResponse } from '../utils/response';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  logger.error('Error: %s', err.stack || err.message);
  const status = err.status || 500;
  res.status(status).json(errorResponse(err.message || 'Internal Server Error', status));
} 