import { Request, Response } from 'express';
import { success, error as errorResponse } from '../utils/response';

export async function healthCheck(req: Request, res: Response) {
  try {
    res.json(success({ status: 'ok', uptime: process.uptime() }));
  } catch (err: any) {
    res.status(500).json(errorResponse('Health check failed'));
  }
} 