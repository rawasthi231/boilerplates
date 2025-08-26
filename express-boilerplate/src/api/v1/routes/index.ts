import { Router } from 'express';
import healthRouter from './health.route';
import userRouter from './user.route';
import { API_PREFIX } from '../utils/constants';

const router = Router();

router.use('/health', healthRouter);
router.use('/users', userRouter);

export default { [API_PREFIX]: router }; 