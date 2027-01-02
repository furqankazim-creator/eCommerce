import dotenv from 'dotenv';

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/appliance_store_pk',
  jwtSecret: process.env.JWT_SECRET || 'dev-insecure-secret-change-in-production',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  adminName: process.env.ADMIN_NAME || 'Store Admin',
  adminEmail: process.env.ADMIN_EMAIL || 'admin@example.com',
  adminPassword: process.env.ADMIN_PASSWORD || 'ChangeMe123!',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
  store: {
    brandName: process.env.BRAND_NAME || 'Ehsaan Commerce',
    whatsappNumber: process.env.WHATSAPP_NUMBER || '923001234567',
    defaultDeliveryFee: Number(process.env.DEFAULT_DELIVERY_FEE) || 250,
    freeDeliveryThreshold: Number(process.env.FREE_DELIVERY_THRESHOLD) || 10000,
  },
};
