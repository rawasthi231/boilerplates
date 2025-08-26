import { Request, Response } from 'express';
import * as userService from '../services/user.service';
import { success, error as errorResponse } from '../utils/response';

export async function getAllUsers(req: Request, res: Response) {
  try {
    const users = await userService.getAllUsers();
    res.json(success(users));
  } catch (err: any) {
    res.status(500).json(errorResponse('Failed to fetch users'));
  }
}

export async function getUserById(req: Request, res: Response) {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return res.status(404).json(errorResponse('User not found'));
    res.json(success(user));
  } catch (err: any) {
    res.status(500).json(errorResponse('Failed to fetch user'));
  }
}

export async function createUser(req: Request, res: Response) {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json(success(user, 'User created'));
  } catch (err: any) {
    res.status(400).json(errorResponse(err.message || 'Failed to create user'));
  }
}

export async function softDeleteUser(req: Request, res: Response) {
  try {
    await userService.softDeleteUser(req.params.id);
    res.json(success(null, 'User soft deleted'));
  } catch (err: any) {
    res.status(400).json(errorResponse(err.message || 'Failed to delete user'));
  }
} 