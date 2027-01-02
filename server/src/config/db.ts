import mongoose from 'mongoose';
import { env } from './env';

let connectionPromise: Promise<typeof mongoose> | null = null;

export async function connectDB(): Promise<void> {
  if (mongoose.connection.readyState === 1) return;

  mongoose.set('strictQuery', true);

  try {
    if (!connectionPromise) {
      connectionPromise = mongoose.connect(env.mongodbUri);
    }
    const conn = await connectionPromise;
    console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  } catch (error) {
    connectionPromise = null;
    console.error('MongoDB connection error:', error);
    throw error;
  }
}

export async function disconnectDB(): Promise<void> {
  connectionPromise = null;
  await mongoose.disconnect();
}
