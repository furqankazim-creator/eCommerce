import mongoose, { Document, Schema, Types } from 'mongoose';

export type StockStatus = 'in_stock' | 'out_of_stock' | 'pre_order';

export interface IProductImage {
  url: string;
  publicId?: string;
  alt?: string;
}

export interface IProductSpecs {
  wattage?: string;
  capacity?: string;
  warranty?: string;
  voltage?: string;
  color?: string;
  brand?: string;
}

export interface IProduct extends Document {
  title: string;
  slug: string;
  category: Types.ObjectId;
  description: string;
  images: IProductImage[];
  videoUrl?: string;
  videoPublicId?: string;
  wholesaleCost: number;
  sellingPrice: number;
  stockStatus: StockStatus;
  specs: IProductSpecs;
  deliveryCharge: number;
  isBestSeller: boolean;
  isNewArrival: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductImageSchema = new Schema<IProductImage>(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, trim: true },
    alt: { type: String, trim: true },
  },
  { _id: false }
);

const ProductSchema = new Schema<IProduct>(
  {
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      maxlength: [140, 'Product title cannot exceed 140 characters'],
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: 'Category',
      required: [true, 'Category is required'],
      index: true,
    },
    description: {
      type: String,
      required: [true, 'Product description is required'],
      trim: true,
      maxlength: [4000, 'Description cannot exceed 4000 characters'],
    },
    images: {
      type: [ProductImageSchema],
      default: [],
    },
    videoUrl: {
      type: String,
      trim: true,
    },
    videoPublicId: {
      type: String,
      trim: true,
    },
    wholesaleCost: {
      type: Number,
      required: [true, 'Wholesale cost is required'],
      min: [0, 'Wholesale cost cannot be negative'],
    },
    sellingPrice: {
      type: Number,
      required: [true, 'Selling price is required'],
      min: [0, 'Selling price cannot be negative'],
    },
    stockStatus: {
      type: String,
      enum: ['in_stock', 'out_of_stock', 'pre_order'],
      default: 'in_stock',
      index: true,
    },
    specs: {
      wattage: { type: String, trim: true },
      capacity: { type: String, trim: true },
      warranty: { type: String, trim: true },
      voltage: { type: String, trim: true, default: '220-240V' },
      color: { type: String, trim: true },
      brand: { type: String, trim: true },
    },
    deliveryCharge: {
      type: Number,
      default: 250,
      min: [0, 'Delivery charge cannot be negative'],
    },
    isBestSeller: {
      type: Boolean,
      default: false,
      index: true,
    },
    isNewArrival: {
      type: Boolean,
      default: false,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

ProductSchema.index({ isActive: 1, category: 1, sellingPrice: 1 });
ProductSchema.index({ title: 'text', description: 'text' });

export const Product = mongoose.model<IProduct>('Product', ProductSchema);
