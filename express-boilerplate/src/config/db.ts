import { PrismaClient } from '@prisma/client';
import env from './env';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: env.DATABASE_URL,
    },
  },
  log: ['query', 'info', 'warn', 'error'],
});

export default prisma; 