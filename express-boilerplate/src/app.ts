import express from 'express';
import helmet from 'helmet';
import logger from './api/v1/utils/logger';
import cors from './api/v1/middleware/cors.middleware';
import { apiLimiter } from './api/v1/middleware/rate-limit.middleware';
import v1Routers from './api/v1/routes';
import { errorHandler } from './api/v1/middleware/error.middleware';

const app = express();

app.use(helmet());
app.use(cors);
app.use(express.json());

// Winston HTTP request logger middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`,
      {
        method: req.method,
        url: req.originalUrl,
        status: res.statusCode,
        duration,
        ip: req.ip,
      },
    );
  });
  next();
});

app.use(apiLimiter);

// API v1 routes
Object.entries(v1Routers).forEach(([prefix, router]) => {
  app.use(prefix, router);
});

// Centralized error handler (must be last)
app.use(errorHandler);

export default app; 