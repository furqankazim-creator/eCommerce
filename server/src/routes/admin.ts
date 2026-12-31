import { Router, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { AdminUser, Category, Product, StoreSettings } from '../models';
import { env } from '../config/env';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary';
import {
  ADMIN_COOKIE_NAME,
  AuthenticatedRequest,
  requireAdmin,
  signAdminToken,
} from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { loginRateLimiter } from '../middleware/rateLimit';
import { slugify } from '../utils/slug';

export const adminRouter = Router();

/* ----------------------------- Validation Schemas ----------------------------- */
const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(6, 'Password is required'),
});

const categorySchema = z.object({
  name: z.string().min(2).max(80),
  description: z.string().max(300).optional().default(''),
  image: z
    .object({
      url: z.string().url(),
      publicId: z.string().optional(),
    })
    .optional(),
  isActive: z.boolean().optional().default(true),
  sortOrder: z.number().int().min(0).optional().default(0),
});

const productSchema = z.object({
  title: z.string().min(2).max(140),
  category: z.string().min(1, 'Category ID is required'),
  description: z.string().min(5).max(4000),
  images: z
    .array(
      z.object({
        url: z.string().min(1),
        publicId: z.string().optional(),
        alt: z.string().optional(),
      })
    )
    .optional()
    .default([]),
  videoUrl: z.string().optional(),
  videoPublicId: z.string().optional(),
  wholesaleCost: z.number().min(0),
  sellingPrice: z.number().min(0),
  stockStatus: z.enum(['in_stock', 'out_of_stock', 'pre_order']).default('in_stock'),
  deliveryCharge: z.number().min(0).optional().default(250),
  specs: z
    .object({
      wattage: z.string().optional(),
      capacity: z.string().optional(),
      warranty: z.string().optional(),
      voltage: z.string().optional(),
      color: z.string().optional(),
      brand: z.string().optional(),
    })
    .optional()
    .default({}),
  isBestSeller: z.boolean().optional().default(false),
  isNewArrival: z.boolean().optional().default(false),
  isActive: z.boolean().optional().default(true),
});

const settingsSchema = z.object({
  brandName: z.string().min(1).max(80).optional(),
  tagline: z.string().max(200).optional(),
  whatsappNumber: z.string().min(10).max(20).optional(),
  supportEmail: z.string().email().optional().or(z.literal('')),
  supportPhone: z.string().max(30).optional(),
  defaultDeliveryFee: z.number().min(0).optional(),
  freeDeliveryThreshold: z.number().min(0).optional(),
});

/* ---------------------------------- Auth Routes ------------------------------- */
adminRouter.post(
  '/login',
  loginRateLimiter,
  validateBody(loginSchema),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body as z.infer<typeof loginSchema>;
      const admin = await AdminUser.findOne({ email: email.toLowerCase() }).select(
        '+passwordHash'
      );

      if (!admin) {
        res.status(401).json({ error: 'Invalid email or password' });
        return;
      }

      const valid = await bcrypt.compare(password, admin.passwordHash);
      if (!valid) {
        res.status(401).json({ error: 'Invalid email or password' });
        return;
      }

      admin.lastLoginAt = new Date();
      await admin.save();

      const token = signAdminToken({
        id: String(admin._id),
        email: admin.email,
        role: admin.role,
      });

      res.cookie(ADMIN_COOKIE_NAME, token, {
        httpOnly: true,
        secure: env.nodeEnv === 'production',
        sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });

      res.json({
        admin: {
          id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.post('/logout', (_req, res: Response) => {
  res.clearCookie(ADMIN_COOKIE_NAME);
  res.json({ ok: true });
});

/* -------------------------- Protected Admin Routes ---------------------------- */
adminRouter.use(requireAdmin);

adminRouter.get('/me', async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const admin = await AdminUser.findById(req.admin?.id).lean();
    if (!admin) {
      res.status(401).json({ error: 'Admin account not found' });
      return;
    }
    res.json({
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

/* --------------------------------- Categories --------------------------------- */
adminRouter.get('/categories', async (_req, res: Response, next: NextFunction) => {
  try {
    const categories = await Category.find().sort({ sortOrder: 1, createdAt: -1 }).lean();
    res.json({ categories });
  } catch (err) {
    next(err);
  }
});

adminRouter.post(
  '/categories',
  validateBody(categorySchema),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const slug = slugify(req.body.name);
      const existing = await Category.findOne({ slug });
      if (existing) {
        res.status(409).json({ error: 'A category with this name already exists' });
        return;
      }
      const category = await Category.create({ ...req.body, slug });
      res.status(201).json({ category });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.put(
  '/categories/:id',
  validateBody(categorySchema.partial()),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const update: Record<string, unknown> = { ...req.body };
      if (typeof req.body.name === 'string') {
        update.slug = slugify(req.body.name);
      }
      const category = await Category.findByIdAndUpdate(req.params.id, update, {
        new: true,
        runValidators: true,
      });
      if (!category) {
        res.status(404).json({ error: 'Category not found' });
        return;
      }
      res.json({ category });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.delete(
  '/categories/:id',
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const inUse = await Product.countDocuments({ category: req.params.id });
      if (inUse > 0) {
        res.status(400).json({
          error: `Cannot delete category: ${inUse} product(s) still belong to it.`,
        });
        return;
      }
      const deleted = await Category.findByIdAndDelete(req.params.id);
      if (!deleted) {
        res.status(404).json({ error: 'Category not found' });
        return;
      }
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  }
);

/* ---------------------------------- Products ---------------------------------- */
adminRouter.get('/products', async (_req, res: Response, next: NextFunction) => {
  try {
    const products = await Product.find()
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .lean();
    res.json({ products });
  } catch (err) {
    next(err);
  }
});

adminRouter.post(
  '/products',
  validateBody(productSchema),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      let slug = slugify(req.body.title);
      const exists = await Product.findOne({ slug });
      if (exists) {
        slug = `${slug}-${Date.now().toString().slice(-4)}`;
      }
      const product = await Product.create({ ...req.body, slug });
      res.status(201).json({ product });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.put(
  '/products/:id',
  validateBody(productSchema.partial()),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });
      if (!product) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.json({ product });
    } catch (err) {
      next(err);
    }
  }
);

adminRouter.delete(
  '/products/:id',
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const deleted = await Product.findByIdAndDelete(req.params.id);
      if (!deleted) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.json({ ok: true });
    } catch (err) {
      next(err);
    }
  }
);

/* --------------------------- Cloudinary Signed Upload ------------------------- */
adminRouter.post('/upload/signature', (_req: AuthenticatedRequest, res: Response) => {
  if (!isCloudinaryConfigured()) {
    res.status(503).json({
      error: 'Cloudinary is not configured yet. Add CLOUDINARY_* keys to server/.env.',
    });
    return;
  }

  const timestamp = Math.round(Date.now() / 1000);
  const folder = 'karachi_store/products';
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder },
    env.cloudinary.apiSecret
  );

  res.json({
    cloudName: env.cloudinary.cloudName,
    apiKey: env.cloudinary.apiKey,
    timestamp,
    folder,
    signature,
  });
});

/* ---------------------------------- Settings ---------------------------------- */
adminRouter.get('/settings', async (_req, res: Response, next: NextFunction) => {
  try {
    const settings = await StoreSettings.findOne({ key: 'default' }).lean();
    res.json({ settings });
  } catch (err) {
    next(err);
  }
});

adminRouter.put(
  '/settings',
  validateBody(settingsSchema),
  async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      const settings = await StoreSettings.findOneAndUpdate(
        { key: 'default' },
        { $set: req.body },
        { upsert: true, new: true, runValidators: true }
      );
      res.json({ settings });
    } catch (err) {
      next(err);
    }
  }
);
