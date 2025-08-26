import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';
import { error as errorResponse } from '../utils/response';

export function authorize(roles: string[]) {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json(errorResponse('Forbidden: insufficient permissions'));
    }
    next();
  };
} 