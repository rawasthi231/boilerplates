import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorize } from '../middleware/authorize.middleware';
import { validate } from '../middleware/validate.middleware';
import { userCreateSchema, userIdParamSchema } from '../validators/user.validator';
import { ROLES } from '../utils/constants';

const router = Router();

router.get('/', authenticate, authorize([ROLES.ADMIN]), userController.getAllUsers);
router.get('/:id', authenticate, authorize([ROLES.ADMIN]), validate(userIdParamSchema, 'params'), userController.getUserById);
router.post('/', validate(userCreateSchema), userController.createUser);
router.delete('/:id', authenticate, authorize([ROLES.ADMIN]), validate(userIdParamSchema, 'params'), userController.softDeleteUser);

export default router; 