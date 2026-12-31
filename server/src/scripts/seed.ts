import bcrypt from 'bcryptjs';
import { connectDB, disconnectDB } from '../config/db';
import { env } from '../config/env';
import { AdminUser, Category, Product, StoreSettings } from '../models';
import { slugify } from '../utils/slug';

const SAMPLE_CATEGORIES = [
  {
    name: 'Electric Kettles',
    description: 'Fast-boil stainless steel and glass electric kettles for daily tea and coffee.',
    sortOrder: 1,
  },
  {
    name: 'Blenders & Choppers',
    description: 'Compact meat choppers, hand blenders, and mixer grinders for everyday prep.',
    sortOrder: 2,
  },
  {
    name: 'Breakfast Appliances',
    description: 'Sandwich makers, toasters, and egg boilers designed for busy mornings.',
    sortOrder: 3,
  },
  {
    name: 'Home Care',
    description: 'Steam irons, garment steamers, and practical small electric essentials.',
    sortOrder: 4,
  },
];

const SAMPLE_PRODUCTS = [
  {
    title: 'Stainless Steel Electric Kettle 1.8L',
    categoryName: 'Electric Kettles',
    description:
      'Durable food-grade stainless steel electric kettle with auto shut-off, boil-dry protection, and 360-degree cordless base. Built for quick daily tea and hot water preparation.',
    wholesaleCost: 1450,
    sellingPrice: 2490,
    stockStatus: 'in_stock' as const,
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: '1500W',
      capacity: '1.8 Liters',
      warranty: '7-day checking & replacement warranty',
      voltage: '220-240V / 50Hz',
      color: 'Brushed Steel',
    },
    images: [],
  },
  {
    title: 'Borosilicate Glass Electric Kettle 1.7L',
    categoryName: 'Electric Kettles',
    description:
      'Heat-resistant borosilicate glass body with concealed heating element and cool-touch handle. Clearly shows water level and boiling progress.',
    wholesaleCost: 2100,
    sellingPrice: 3450,
    stockStatus: 'in_stock' as const,
    deliveryCharge: 250,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: '1850W',
      capacity: '1.7 Liters',
      warranty: '7-day checking & replacement warranty',
      voltage: '220-240V / 50Hz',
      color: 'Clear / Black',
    },
    images: [],
  },
  {
    title: 'Electric Meat & Vegetable Chopper 2L',
    categoryName: 'Blenders & Choppers',
    description:
      'Heavy-duty 2-liter stainless steel bowl chopper with 4 sharp S-blades and two speed controls. Ideal for keema, onions, garlic, nuts, and chutney.',
    wholesaleCost: 2300,
    sellingPrice: 3890,
    stockStatus: 'in_stock' as const,
    deliveryCharge: 300,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: '500W',
      capacity: '2.0 Liters',
      warranty: '7-day checking & replacement warranty',
      voltage: '220-240V / 50Hz',
      color: 'Silver / Green',
    },
    images: [],
  },
  {
    title: 'Immersion Hand Blender with Whisk',
    categoryName: 'Blenders & Choppers',
    description:
      'Ergonomic hand blender with detachable stainless steel shaft and whisk attachment for smoothies, lassi, soups, and baby food.',
    wholesaleCost: 1950,
    sellingPrice: 3190,
    stockStatus: 'in_stock' as const,
    deliveryCharge: 250,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: '400W',
      capacity: 'Handheld (no jar)',
      warranty: '7-day checking & replacement warranty',
      voltage: '220-240V / 50Hz',
      color: 'Matte Black / Steel',
    },
    images: [],
  },
  {
    title: 'Non-Stick 2-Slice Sandwich Maker',
    categoryName: 'Breakfast Appliances',
    description:
      'Compact grill-plate sandwich maker with indicator lights, cool-touch latch handle, and easy-wipe non-stick coating for quick toasted sandwiches.',
    wholesaleCost: 1850,
    sellingPrice: 2990,
    stockStatus: 'in_stock' as const,
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: '750W',
      capacity: '2 Slices',
      warranty: '7-day checking & replacement warranty',
      voltage: '220-240V / 50Hz',
      color: 'Matte Black',
    },
    images: [],
  },
  {
    title: 'Ceramic Soleplate Steam Iron 2200W',
    categoryName: 'Home Care',
    description:
      'Smooth-glide ceramic soleplate steam iron with vertical steam burst, anti-drip valve, and adjustable fabric temperature dial.',
    wholesaleCost: 2700,
    sellingPrice: 4350,
    stockStatus: 'in_stock' as const,
    deliveryCharge: 300,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: '2200W',
      capacity: '300ml water tank',
      warranty: '6-month motor/heating warranty',
      voltage: '220-240V / 50Hz',
      color: 'Forest Green / White',
    },
    images: [],
  },
];

async function seed() {
  await connectDB();

  console.log('Seeding store settings...');
  await StoreSettings.findOneAndUpdate(
    { key: 'default' },
    {
      $setOnInsert: {
        key: 'default',
        brandName: env.store.brandName,
        whatsappNumber: env.store.whatsappNumber,
        defaultDeliveryFee: env.store.defaultDeliveryFee,
        freeDeliveryThreshold: env.store.freeDeliveryThreshold,
      },
    },
    { upsert: true, new: true }
  );

  console.log('Seeding admin user...');
  const passwordHash = await bcrypt.hash(env.adminPassword, 12);
  await AdminUser.findOneAndUpdate(
    { email: env.adminEmail.toLowerCase() },
    {
      $setOnInsert: {
        name: env.adminName,
        email: env.adminEmail.toLowerCase(),
        passwordHash,
        role: 'super_admin',
      },
    },
    { upsert: true, new: true }
  );

  console.log('Seeding categories...');
  const categoryMap = new Map<string, string>();
  for (const cat of SAMPLE_CATEGORIES) {
    const slug = slugify(cat.name);
    const doc = await Category.findOneAndUpdate(
      { slug },
      {
        $setOnInsert: {
          name: cat.name,
          slug,
          description: cat.description,
          sortOrder: cat.sortOrder,
          isActive: true,
        },
      },
      { upsert: true, new: true }
    );
    categoryMap.set(cat.name, String(doc._id));
  }

  console.log('Seeding products...');
  for (const item of SAMPLE_PRODUCTS) {
    const slug = slugify(item.title);
    const categoryId = categoryMap.get(item.categoryName);
    if (!categoryId) continue;

    await Product.findOneAndUpdate(
      { slug },
      {
        $setOnInsert: {
          title: item.title,
          slug,
          category: categoryId,
          description: item.description,
          images: item.images,
          wholesaleCost: item.wholesaleCost,
          sellingPrice: item.sellingPrice,
          stockStatus: item.stockStatus,
          deliveryCharge: item.deliveryCharge,
          specs: item.specs,
          isBestSeller: item.isBestSeller,
          isNewArrival: item.isNewArrival,
          isActive: true,
        },
      },
      { upsert: true, new: true }
    );
  }

  const [catCount, prodCount, adminCount] = await Promise.all([
    Category.countDocuments(),
    Product.countDocuments(),
    AdminUser.countDocuments(),
  ]);

  console.log(
    `Seed complete. Categories: ${catCount}, Products: ${prodCount}, Admins: ${adminCount}`
  );
  await disconnectDB();
}

seed().catch(async (err) => {
  console.error('Seed failed:', err);
  await disconnectDB();
  process.exit(1);
});
