import cors from 'cors';
import env from '../../../config/env';

export const corsOptions = {
  origin: env.CORS_ORIGIN.split(','),
  credentials: true,
};

export default cors(corsOptions); 