import type { IncomingMessage, ServerResponse } from 'http';
import { app } from '../server/src/app';
import { connectDB } from '../server/src/config/db';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  try {
    await connectDB();
  } catch (err) {
    console.error('Database connection failed in serverless handler:', err);
  }
  return app(req as never, res as never);
}
