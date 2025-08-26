import app from './app';
import env from './config/env';
import prisma from './config/db';
import redisClient from './config/redis';
import logger from './api/v1/utils/logger';

const port = parseInt(env.PORT, 10) || 3000;

async function start() {
  try {
    await prisma.$connect();
    await redisClient.connect();
    app.listen(port, () => {
      logger.info(`Server running on http://localhost:${port}`);
    });
  } catch (err) {
    logger.error('Startup error: %s', err);
    process.exit(1);
  }
}

start();

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  await redisClient.disconnect();
  process.exit(0);
});