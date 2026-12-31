import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import mongoose from 'mongoose';
import { env } from './config/env';
import { isCloudinaryConfigured } from './config/cloudinary';
import { Category, Product, Order, Customer } from './models';
import { apiRateLimiter } from './middleware/rateLimit';
import { publicRouter } from './routes/public';
import { adminRouter } from './routes/admin';

export const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(cookieParser());
app.use('/api', apiRateLimiter);

// Health check & database status
app.get('/api/health', async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const dbReady = mongoose.connection.readyState === 1;
    let counts = null;

    if (dbReady) {
      const [categories, products, orders, customers] = await Promise.all([
        Category.countDocuments(),
        Product.countDocuments(),
        Order.countDocuments(),
        Customer.countDocuments(),
      ]);
      counts = { categories, products, orders, customers };
    }

    res.status(dbReady ? 200 : 503).json({
      status: dbReady ? 'ok' : 'degraded',
      service: 'appliance-store-server',
      environment: env.nodeEnv,
      database: dbReady ? 'connected' : 'disconnected',
      cloudinaryConfigured: isCloudinaryConfigured(),
      counts,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

// API Routes
app.use('/api', publicRouter);
app.use('/api/admin', adminRouter);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({
    error: env.nodeEnv === 'production' ? 'Internal server error' : err.message,
  });
});
