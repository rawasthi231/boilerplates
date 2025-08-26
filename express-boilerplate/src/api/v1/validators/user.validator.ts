import { z } from 'zod';

export const userCreateSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().optional(),
});

export const userIdParamSchema = z.object({
  id: z.string().uuid(),
}); 