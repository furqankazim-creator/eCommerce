import mongoose, { Document, Schema } from 'mongoose';

export interface IStoreSettings extends Document {
  key: string;
  brandName: string;
  tagline: string;
  whatsappNumber: string;
  supportEmail?: string;
  supportPhone?: string;
  defaultDeliveryFee: number;
  freeDeliveryThreshold: number;
  heroOfferTitle: string;
  heroOfferSubtitle: string;
  heroOfferCtaText: string;
  heroOfferLink: string;
  heroOfferImage?: string;
  warrantySummary: string;
  codSummary: string;
  createdAt: Date;
  updatedAt: Date;
}

const StoreSettingsSchema = new Schema<IStoreSettings>(
  {
    key: {
      type: String,
      default: 'default',
      unique: true,
      immutable: true,
    },
    brandName: {
      type: String,
      required: true,
      trim: true,
      default: 'Ehsaan Commerce',
    },
    tagline: {
      type: String,
      trim: true,
      default: 'Reliable electric home & kitchen appliances across Pakistan.',
    },
    whatsappNumber: {
      type: String,
      required: true,
      trim: true,
      default: '923001234567',
    },
    supportEmail: {
      type: String,
      trim: true,
    },
    supportPhone: {
      type: String,
      trim: true,
    },
    defaultDeliveryFee: {
      type: Number,
      default: 250,
      min: 0,
    },
    freeDeliveryThreshold: {
      type: Number,
      default: 10000,
      min: 0,
    },
    heroOfferTitle: {
      type: String,
      trim: true,
      default: 'Everyday Kitchen Appliances, Built to Last',
    },
    heroOfferSubtitle: {
      type: String,
      trim: true,
      default: 'Cash on Delivery across Pakistan with checking warranty on every order.',
    },
    heroOfferCtaText: {
      type: String,
      trim: true,
      default: 'Shop Appliances',
    },
    heroOfferLink: {
      type: String,
      trim: true,
      default: '/shop',
    },
    heroOfferImage: {
      type: String,
      trim: true,
    },
    warrantySummary: {
      type: String,
      trim: true,
      default: '7-day checking & replacement warranty on manufacturing defects.',
    },
    codSummary: {
      type: String,
      trim: true,
      default: 'Cash on Delivery available nationwide in 3–5 working days.',
    },
  },
  {
    timestamps: true,
  }
);

export const StoreSettings = mongoose.model<IStoreSettings>(
  'StoreSettings',
  StoreSettingsSchema
);
