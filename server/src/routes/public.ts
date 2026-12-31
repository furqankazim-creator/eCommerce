import { Router, Request, Response, NextFunction } from 'express';
import { Category, Product, StoreSettings } from '../models';

export const publicRouter = Router();

// GET /api/categories — active categories sorted by sortOrder
publicRouter.get(
  '/categories',
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const categories = await Category.find({ isActive: true })
        .sort({ sortOrder: 1, name: 1 })
        .lean();
      res.json({ categories });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/products — active products (NEVER exposes wholesaleCost)
publicRouter.get(
  '/products',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { category, search, sort } = req.query as Record<string, string | undefined>;
      const filter: Record<string, unknown> = { isActive: true };

      if (category && category !== 'all') {
        const catDoc = await Category.findOne({ slug: category.toLowerCase() })
          .select('_id')
          .lean();
        if (!catDoc) {
          res.json({ products: [] });
          return;
        }
        filter.category = catDoc._id;
      }

      if (search && search.trim()) {
        const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        filter.$or = [
          { title: { $regex: escaped, $options: 'i' } },
          { description: { $regex: escaped, $options: 'i' } },
        ];
      }

      let sortObj: Record<string, 1 | -1> = { createdAt: -1 };
      if (sort === 'price_asc') sortObj = { sellingPrice: 1 };
      if (sort === 'price_desc') sortObj = { sellingPrice: -1 };

      const products = await Product.find(filter)
        .select('-wholesaleCost')
        .populate('category', 'name slug')
        .sort(sortObj)
        .lean();

      res.json({ products });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/products/:slug — single active product (NEVER exposes wholesaleCost)
publicRouter.get(
  '/products/:slug',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const product = await Product.findOne({
        slug: String(req.params.slug).toLowerCase(),
        isActive: true,
      })
        .select('-wholesaleCost')
        .populate('category', 'name slug')
        .lean();

      if (!product) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      const related = await Product.find({
        _id: { $ne: product._id },
        category: product.category,
        isActive: true,
      })
        .select('-wholesaleCost')
        .limit(4)
        .lean();

      res.json({ product, related });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/settings — public store settings
publicRouter.get(
  '/settings',
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const settings = await StoreSettings.findOne({ key: 'default' }).lean();
      res.json({ settings });
    } catch (err) {
      next(err);
    }
  }
);
