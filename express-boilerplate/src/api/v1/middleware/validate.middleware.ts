import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { error as errorResponse } from '../utils/response';

export function validate(schema: ZodSchema<any>, property: 'body' | 'query' | 'params' = 'body') {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[property]);
    if (!result.success) {
      return res.status(400).json(errorResponse(result.error.errors.map(e => e.message).join(', ')));
    }
    req[property] = result.data;
    next();
  };
} 