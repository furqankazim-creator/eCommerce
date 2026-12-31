import mongoose, { Document, Schema, Types } from 'mongoose';

export type OrderStatus =
  | 'New'
  | 'Confirmed'
  | 'Packed'
  | 'Shipped'
  | 'Delivered'
  | 'Returned'
  | 'Cancelled';

export interface IOrderItem {
  product: Types.ObjectId;
  title: string;
  slug: string;
  imageUrl?: string;
  quantity: number;
  unitPrice: number;
  wholesaleCost: number;
  deliveryCharge: number;
  lineTotal: number;
}

export interface IStatusHistoryEntry {
  status: OrderStatus;
  note?: string;
  updatedAt: Date;
}

export interface IOrder extends Document {
  orderNumber: string;
  customer: Types.ObjectId;
  shippingInfo: {
    name: string;
    phone: string;
    city: string;
    address: string;
  };
  items: IOrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  totalCost: number;
  estimatedProfit: number;
  paymentMethod: 'COD';
  status: OrderStatus;
  courierName?: string;
  trackingNumber?: string;
  adminNotes?: string;
  statusHistory: IStatusHistoryEntry[];
  sourceIp?: string;
  userAgent?: string;
  createdAt: Date;
  updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    product: {
      type: Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    imageUrl: { type: String, trim: true },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, required: true, min: 0 },
    wholesaleCost: { type: Number, required: true, min: 0 },
    deliveryCharge: { type: Number, required: true, min: 0 },
    lineTotal: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const StatusHistorySchema = new Schema<IStatusHistoryEntry>(
  {
    status: {
      type: String,
      enum: ['New', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Returned', 'Cancelled'],
      required: true,
    },
    note: { type: String, trim: true },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    customer: {
      type: Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
      index: true,
    },
    shippingInfo: {
      name: { type: String, required: true, trim: true },
      phone: { type: String, required: true, trim: true, index: true },
      city: { type: String, required: true, trim: true },
      address: { type: String, required: true, trim: true },
    },
    items: {
      type: [OrderItemSchema],
      required: true,
      validate: {
        validator: (items: IOrderItem[]) => items.length > 0,
        message: 'Order must contain at least one item',
      },
    },
    subtotal: { type: Number, required: true, min: 0 },
    deliveryFee: { type: Number, required: true, min: 0 },
    total: { type: Number, required: true, min: 0 },
    totalCost: { type: Number, required: true, min: 0 },
    estimatedProfit: { type: Number, required: true },
    paymentMethod: {
      type: String,
      enum: ['COD'],
      default: 'COD',
    },
    status: {
      type: String,
      enum: ['New', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Returned', 'Cancelled'],
      default: 'New',
      index: true,
    },
    courierName: { type: String, trim: true },
    trackingNumber: { type: String, trim: true },
    adminNotes: { type: String, trim: true, maxlength: 2000 },
    statusHistory: {
      type: [StatusHistorySchema],
      default: [],
    },
    sourceIp: { type: String, trim: true },
    userAgent: { type: String, trim: true },
  },
  {
    timestamps: true,
  }
);

OrderSchema.index({ createdAt: -1 });
OrderSchema.index({ orderNumber: 1, 'shippingInfo.phone': 1 });

export const Order = mongoose.model<IOrder>('Order', OrderSchema);
