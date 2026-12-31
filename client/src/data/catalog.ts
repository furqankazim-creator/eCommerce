export type StockStatus = 'in_stock' | 'out_of_stock' | 'pre_order';

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  categorySlug: string;
  categoryName: string;
  description: string;
  images: string[];
  videoUrl?: string;
  wholesaleCost?: number;
  sellingPrice: number;
  stockStatus: StockStatus;
  deliveryCharge: number;
  isBestSeller: boolean;
  isNewArrival: boolean;
  specs: {
    wattage: string;
    capacity: string;
    warranty: string;
    voltage: string;
    color: string;
  };
}

export const CATEGORIES: Category[] = [
  {
    id: 'cat-winter',
    name: 'Winter Essentials',
    slug: 'winter-essentials',
    description: 'Warm hoodies, beanies, gloves, heaters, and rechargeable hot water bags for Karachi winters.',
    image:
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-home',
    name: 'Home & Kitchen',
    slug: 'home-kitchen',
    description: 'Electric kettles, choppers, 3D wall clocks, and storage organizers for everyday homes.',
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-tech',
    name: 'Electronics',
    slug: 'electronics-gadgets',
    description: 'Smartwatches, fast-charge power banks for load-shedding, and wireless earbuds.',
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-fitness',
    name: 'Fitness & Care',
    slug: 'fitness-care',
    description: 'Yoga mats, daily skincare essentials, and home massagers for health & wellness.',
    image:
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-kids',
    name: 'Kids & Baby',
    slug: 'kids-baby',
    description: 'Velvet prayer mats (janamaz), LCD writing tablets, and fun cartoon watches.',
    image:
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-fashion',
    name: 'Fashion & Gifts',
    slug: 'fashion-accessories',
    description: 'Everyday hijabs, ladies handbags, and men’s classic watch gift sets.',
    image:
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-islamic',
    name: 'Islamic & Ramadan',
    slug: 'islamic-ramadan',
    description: 'Attar, prayer mats, digital zikr counters, kufi caps, and Ramadan gift sets.',
    image:
      'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'cat-auto',
    name: 'Car & Bike',
    slug: 'car-bike',
    description: 'Phone holders, bike covers (70/125cc), car vacuums, and daily riding gear.',
    image: '/products/bike-cover.jpg',
  },
];

export const PRODUCTS: Product[] = [
  /* ------------------------ WINTER ESSENTIALS ------------------------ */
  {
    id: 'w-1',
    title: 'Exfoliating Bath Scrub Gloves (Pair)',
    slug: 'exfoliating-bath-scrub-gloves',
    categorySlug: 'winter-essentials',
    categoryName: 'Winter Essentials',
    description:
      'Soft textured bath exfoliating gloves designed to gently remove dry winter skin, improve lather, and leave skin smooth. Lightweight, quick-drying, and reusable.',
    images: [
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1000&q=85',
    ],
    wholesaleCost: 70,
    sellingPrice: 162,
    stockStatus: 'in_stock',
    deliveryCharge: 180,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: 'Non-Electric',
      capacity: '1 Pair (Free Size)',
      warranty: 'Checking on delivery',
      voltage: 'N/A',
      color: 'Assorted',
    },
  },
  {
    id: 'w-2',
    title: 'Winter Beanie Cap + Neck Warmer Set',
    slug: 'winter-beanie-cap-neck-warmer-set',
    categorySlug: 'winter-essentials',
    categoryName: 'Winter Essentials',
    description:
      'Fleece-lined knit beanie hat paired with a matching stretch neck warmer. Ideal for chilly Karachi mornings, evening bike rides, and outdoor travel.',
    images: [
      'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=1000&q=85',
    ],
    wholesaleCost: 200,
    sellingPrice: 349,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: true,
    isNewArrival: true,
    specs: {
      wattage: 'Fleece Lined',
      capacity: '2-Piece Set',
      warranty: '7-day exchange warranty',
      voltage: 'N/A',
      color: 'Black / Charcoal',
    },
  },
  {
    id: 'w-3',
    title: 'Rechargeable Electric Hot Water Bag',
    slug: 'rechargeable-hot-water-bag',
    categorySlug: 'winter-essentials',
    categoryName: 'Winter Essentials',
    description:
      'Pre-sealed velvet electric heating pad that warms up in minutes without refilling water. Ideal for back pain, cramps, cold feet, and cozy beds during winter nights.',
    images: [
      '/products/hot-water-bag.jpg',
    ],
    wholesaleCost: 500,
    sellingPrice: 899,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: true,
    specs: {
      wattage: '500W',
      capacity: 'Auto Cut-Off',
      warranty: '7-day checking warranty',
      voltage: '220-240V / 50Hz',
      color: 'Maroon / Grey',
    },
  },
  {
    id: 'w-4',
    title: 'Compact Electric Room Heater 2000W',
    slug: 'compact-electric-room-heater-2000w',
    categorySlug: 'winter-essentials',
    categoryName: 'Winter Essentials',
    description:
      'Portable fan room heater with two heat settings, cool-air mode, and built-in overheat safety cut-off. Heats small to medium bedrooms quickly.',
    images: [
      '/products/heater.jpg',
    ],
    sellingPrice: 3490,
    stockStatus: 'in_stock',
    deliveryCharge: 300,
    isBestSeller: true,
    isNewArrival: true,
    specs: {
      wattage: '2000W',
      capacity: '2 Heat Modes',
      warranty: '7-day checking warranty',
      voltage: '220-240V / 50Hz',
      color: 'White / Matte Black',
    },
  },
  {
    id: 'w-5',
    title: "Men's Fleece Zipper Hoodie",
    slug: 'mens-fleece-zipper-hoodie',
    categorySlug: 'winter-essentials',
    categoryName: 'Winter Essentials',
    description:
      'Warm brushed fleece zipper hoodie with soft inner lining, ribbed cuffs, and deep side pockets. Comfortable regular fit for daily winter wear.',
    images: [
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 1490,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Heavy Fleece',
      capacity: 'M / L / XL',
      warranty: '7-day size exchange',
      voltage: 'N/A',
      color: 'Black / Olive / Grey',
    },
  },
  {
    id: 'w-6',
    title: 'Motorcycle Thermal Riding Gloves',
    slug: 'motorcycle-thermal-riding-gloves',
    categorySlug: 'winter-essentials',
    categoryName: 'Winter Essentials',
    description:
      'Windproof padded winter gloves with anti-slip palm grip and touchscreen fingertips — built for Karachi riders commuting on cool mornings and nights.',
    images: [
      '/products/riding-gloves.jpg',
    ],
    sellingPrice: 1190,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Windproof',
      capacity: 'Full Finger',
      warranty: '7-day checking warranty',
      voltage: 'N/A',
      color: 'Matte Black',
    },
  },

  /* -------------------------- HOME & KITCHEN ------------------------- */
  {
    id: 'hk-1',
    title: '3D Wooden Wall Clock (Silent Sweep)',
    slug: '3d-wooden-wall-clock',
    categorySlug: 'home-kitchen',
    categoryName: 'Home & Kitchen',
    description:
      'Minimalist laser-cut 3D wooden wall clock with silent non-ticking quartz movement. Easy to mount and elevates living rooms, bedrooms, or offices.',
    images: [
      'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=1000&q=85',
    ],
    wholesaleCost: 130,
    sellingPrice: 249,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: '1× AA Battery',
      capacity: '12 Inch',
      warranty: '7-day checking warranty',
      voltage: 'Battery',
      color: 'Natural Wood / Black',
    },
  },
  {
    id: 'hk-2',
    title: 'Stainless Steel Electric Kettle 1.8L',
    slug: 'stainless-steel-electric-kettle-18l',
    categorySlug: 'home-kitchen',
    categoryName: 'Home & Kitchen',
    description:
      'Food-grade stainless steel electric kettle with auto shut-off, boil-dry protection, and 360-degree cordless base. Built for quick daily tea and hot water.',
    images: [
      '/products/kettle.jpg',
    ],
    sellingPrice: 2490,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: '1500W',
      capacity: '1.8 Liters',
      warranty: '7-day checking warranty',
      voltage: '220-240V / 50Hz',
      color: 'Brushed Steel',
    },
  },
  {
    id: 'hk-3',
    title: 'Electric Meat & Vegetable Chopper 2L',
    slug: 'electric-meat-vegetable-chopper-2l',
    categorySlug: 'home-kitchen',
    categoryName: 'Home & Kitchen',
    description:
      'Heavy-duty 2-liter stainless steel bowl chopper with 4 sharp S-blades and two speeds for keema, onions, garlic, nuts, and chutney.',
    images: [
      '/products/chopper.jpg',
    ],
    sellingPrice: 3890,
    stockStatus: 'in_stock',
    deliveryCharge: 300,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: '500W',
      capacity: '2.0 Liters',
      warranty: '7-day checking warranty',
      voltage: '220-240V / 50Hz',
      color: 'Silver',
    },
  },
  {
    id: 'hk-4',
    title: 'Kitchen Storage & Organizer Box Set',
    slug: 'kitchen-storage-organizer-box-set',
    categorySlug: 'home-kitchen',
    categoryName: 'Home & Kitchen',
    description:
      'Clear stackable pantry and fridge storage boxes with airtight snap lids to keep daal, rice, snacks, and vegetables fresh and clutter-free.',
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 1290,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'BPA-Free',
      capacity: '4-Piece Set',
      warranty: '7-day checking warranty',
      voltage: 'N/A',
      color: 'Clear / White',
    },
  },

  /* ----------------------- ELECTRONICS & GADGETS ---------------------- */
  {
    id: 'el-1',
    title: 'Smartwatch S8 Ultra Style',
    slug: 'smartwatch-s8-ultra-style',
    categorySlug: 'electronics-gadgets',
    categoryName: 'Electronics',
    description:
      'Large HD full-touch display smartwatch with Bluetooth calling, notifications, step tracking, and replaceable silicone strap. Compatible with Android and iPhone.',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 3290,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: true,
    specs: {
      wattage: 'USB Magnetic',
      capacity: '49mm Display',
      warranty: '7-day checking warranty',
      voltage: '5V Charging',
      color: 'Black / Orange Strap',
    },
  },
  {
    id: 'el-2',
    title: 'Fast-Charge Power Bank 10,000mAh',
    slug: 'fast-charge-power-bank-10000mah',
    categorySlug: 'electronics-gadgets',
    categoryName: 'Electronics',
    description:
      'Slim dual-USB portable power bank with LED battery indicator and built-in surge protection — essential daily backup for Karachi load-shedding.',
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 2190,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: '22.5W Fast',
      capacity: '10,000mAh',
      warranty: '7-day checking warranty',
      voltage: 'USB-C / USB-A',
      color: 'Matte Black',
    },
  },
  {
    id: 'el-3',
    title: 'Wireless Earbuds with Charging Case',
    slug: 'wireless-earbuds-charging-case',
    categorySlug: 'electronics-gadgets',
    categoryName: 'Electronics',
    description:
      'Compact Bluetooth 5.3 TWS earbuds with touch controls, clear call mic, and pocket-sized charging case for daily commuting, gym, and study.',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 1690,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Bluetooth 5.3',
      capacity: 'Up to 4h / charge',
      warranty: '7-day checking warranty',
      voltage: 'Type-C Case',
      color: 'White / Black',
    },
  },

  /* ------------------------- FITNESS & CARE --------------------------- */
  {
    id: 'fc-1',
    title: 'Non-Slip Yoga & Exercise Mat (6mm)',
    slug: 'non-slip-yoga-exercise-mat',
    categorySlug: 'fitness-care',
    categoryName: 'Fitness & Care',
    description:
      'Cushioned high-density foam mat with textured anti-slip surface for home workouts, stretching, pilates, and daily core exercises.',
    images: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=1000&q=85',
    ],
    wholesaleCost: 380,
    sellingPrice: 649,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: '6mm Cushioned',
      capacity: '173 × 61 cm',
      warranty: '7-day checking warranty',
      voltage: 'N/A',
      color: 'Black / Green / Purple',
    },
  },
  {
    id: 'fc-2',
    title: 'Electric Neck & Back Massager',
    slug: 'electric-neck-back-massager',
    categorySlug: 'fitness-care',
    categoryName: 'Fitness & Care',
    description:
      'Deep-kneading soothing massage cushion with gentle optional warmth for stiff necks, shoulders, and lower back relief after long work hours.',
    images: [
      '/products/massager.jpg',
    ],
    sellingPrice: 1890,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: '24W',
      capacity: 'Dual Direction',
      warranty: '7-day checking warranty',
      voltage: '220-240V / Adapter',
      color: 'Charcoal / Tan',
    },
  },
  {
    id: 'fc-3',
    title: 'Daily Hydrating Skincare Duo',
    slug: 'daily-hydrating-skincare-duo',
    categorySlug: 'fitness-care',
    categoryName: 'Fitness & Care',
    description:
      'Gentle hydrating face serum paired with nourishing moisturizer formulated for everyday dry and combination skin.',
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 1450,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Sealed Pack',
      capacity: '2-Piece Set',
      warranty: 'Sealed inspection',
      voltage: 'N/A',
      color: 'Glass Dropper',
    },
  },

  /* --------------------------- KIDS & BABY ---------------------------- */
  {
    id: 'kb-1',
    title: 'Kids Velvet Prayer Mat (Janamaz)',
    slug: 'kids-velvet-prayer-mat-janamaz',
    categorySlug: 'kids-baby',
    categoryName: 'Kids & Baby',
    description:
      'Soft velvet kids janamaz with neat stitched border and comfortable lightweight padding — a thoughtful gift for children learning daily prayer.',
    images: [
      'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1000&q=85',
    ],
    wholesaleCost: 185,
    sellingPrice: 346,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: 'Soft Velvet',
      capacity: 'Kids Size',
      warranty: '7-day checking warranty',
      voltage: 'N/A',
      color: 'Assorted Colors',
    },
  },
  {
    id: 'kb-2',
    title: 'LCD Writing Tablet for Kids (8.5")',
    slug: 'lcd-writing-tablet-kids',
    categorySlug: 'kids-baby',
    categoryName: 'Kids & Baby',
    description:
      'Paperless eye-friendly drawing & doodle pad with stylus pen and one-click erase lock button. Keeps kids busy learning without mess.',
    images: [
      '/products/lcd-tablet.jpg',
    ],
    sellingPrice: 590,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Coin Battery',
      capacity: '8.5 Inch Screen',
      warranty: '7-day checking warranty',
      voltage: 'Ultra Low Power',
      color: 'Blue / Pink / Black',
    },
  },
  {
    id: 'kb-3',
    title: 'Kids Cartoon Silicone Wrist Watch',
    slug: 'kids-cartoon-wrist-watch',
    categorySlug: 'kids-baby',
    categoryName: 'Kids & Baby',
    description:
      'Lightweight waterproof-splash digital strap watch with soft skin-friendly silicone band and bright fun character design.',
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 287,
    stockStatus: 'in_stock',
    deliveryCharge: 180,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: 'LED Digital',
      capacity: 'Adjustable Strap',
      warranty: '7-day checking warranty',
      voltage: 'Battery Included',
      color: 'Assorted',
    },
  },

  /* ----------------------- FASHION & ACCESSORIES ---------------------- */
  {
    id: 'fa-1',
    title: 'Everyday Soft Georgette Hijab Scarf',
    slug: 'everyday-soft-georgette-hijab',
    categorySlug: 'fashion-accessories',
    categoryName: 'Fashion & Gifts',
    description:
      'Breathable, easy-drape georgette hijab scarf suitable for university, office, and daily wear across all seasons in Karachi.',
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85',
    ],
    wholesaleCost: 300,
    sellingPrice: 699,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Georgette',
      capacity: 'Full Length',
      warranty: '7-day exchange warranty',
      voltage: 'N/A',
      color: 'Beige / Black / Sage',
    },
  },
  {
    id: 'fa-2',
    title: 'Ladies Classic Crossbody Handbag',
    slug: 'ladies-classic-crossbody-handbag',
    categorySlug: 'fashion-accessories',
    categoryName: 'Fashion & Gifts',
    description:
      'Structured everyday PU leather crossbody handbag with smooth zipper pocket and adjustable strap — holds phone, wallet, and essentials neatly.',
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 1890,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: 'PU Leather',
      capacity: 'Medium Size',
      warranty: '7-day checking warranty',
      voltage: 'N/A',
      color: 'Tan / Black',
    },
  },
  {
    id: 'fa-3',
    title: "Men's Classic Watch Gift Set",
    slug: 'mens-classic-watch-gift-set',
    categorySlug: 'fashion-accessories',
    categoryName: 'Fashion & Gifts',
    description:
      'Sleek analog wristwatch presented in a neat gift box — ready for birthdays, Eid, anniversaries, or everyday office wear.',
    images: [
      'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 1650,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Quartz',
      capacity: 'Gift Box Pack',
      warranty: '7-day checking warranty',
      voltage: 'Battery Included',
      color: 'Silver / Black Dial',
    },
  },

  /* ---------------------- ISLAMIC & RAMADAN ----------------------- */
  {
    id: 'is-1',
    title: 'Pure Alcohol-Free Attar (6ml)',
    slug: 'pure-attar-6ml',
    categorySlug: 'islamic-ramadan',
    categoryName: 'Islamic & Ramadan',
    description:
      'Long-lasting concentrated roll-on attar perfume ideal for Jummah, daily prayers, Eid, and thoughtful gifting.',
    images: [
      '/products/attar.jpg',
    ],
    wholesaleCost: 400,
    sellingPrice: 940,
    stockStatus: 'in_stock',
    deliveryCharge: 180,
    isBestSeller: true,
    isNewArrival: true,
    specs: {
      wattage: 'Alcohol-Free',
      capacity: '6ml Roll-On',
      warranty: 'Sealed bottle',
      voltage: 'N/A',
      color: 'Amber Glass',
    },
  },
  {
    id: 'is-2',
    title: 'Digital Zikr Tasbeeh Counter',
    slug: 'digital-zikr-counter',
    categorySlug: 'islamic-ramadan',
    categoryName: 'Islamic & Ramadan',
    description:
      'Ergonomic ring-style digital zikr counter with crisp LCD screen, reset button, and silent click — ideal for daily azkar and Ramadan.',
    images: [
      '/products/zikr-counter.jpg',
    ],
    sellingPrice: 1209,
    stockStatus: 'in_stock',
    deliveryCharge: 180,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Digital LCD',
      capacity: 'Up to 99,999',
      warranty: '7-day checking warranty',
      voltage: 'Battery Included',
      color: 'Black / Gold',
    },
  },
  {
    id: 'is-3',
    title: 'Prayer Mat + Attar + Tasbeeh Gift Set',
    slug: 'prayer-mat-attar-tasbeeh-gift-set',
    categorySlug: 'islamic-ramadan',
    categoryName: 'Islamic & Ramadan',
    description:
      'Complete boxed Islamic gift set featuring a soft prayer mat, 6ml attar bottle, and tasbeeh — popular for Ramadan, Eid, and Umrah gifting.',
    images: [
      'https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 2809,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: true,
    specs: {
      wattage: 'Gift Box Set',
      capacity: '3-Piece Combo',
      warranty: '7-day checking warranty',
      voltage: 'N/A',
      color: 'Emerald / Gold',
    },
  },
  {
    id: 'is-4',
    title: 'Fresh Woody Impression Perfume',
    slug: 'fresh-woody-impression-perfume',
    categorySlug: 'islamic-ramadan',
    categoryName: 'Islamic & Ramadan',
    description:
      'Crisp bergamot and woody impression spray inspired by classic luxury scents — long-lasting everyday fragrance at an accessible PKR price.',
    images: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 587,
    stockStatus: 'in_stock',
    deliveryCharge: 180,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: 'EDP Spray',
      capacity: '30ml Pocket',
      warranty: 'Sealed inspection',
      voltage: 'N/A',
      color: 'Clear / Black Cap',
    },
  },

  /* ----------------------- GROOMING & AUTO ------------------------- */
  {
    id: 'gr-1',
    title: "Men's T9 Cordless Hair & Beard Trimmer",
    slug: 'mens-t9-beard-trimmer',
    categorySlug: 'fitness-care',
    categoryName: 'Fitness & Care',
    description:
      'USB rechargeable T-blade zero-gap trimmer with guide combs and stainless metal body for crisp beard lines, edging, and home haircuts.',
    images: [
      '/products/t9-trimmer.jpg',
    ],
    wholesaleCost: 520,
    sellingPrice: 1090,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: true,
    isNewArrival: true,
    specs: {
      wattage: '5W USB Charge',
      capacity: '4 Guide Combs',
      warranty: '7-day checking warranty',
      voltage: '5V Rechargeable',
      color: 'Antique Gold / Black',
    },
  },
  {
    id: 'gr-2',
    title: 'Moroccan Argan Beard & Hair Oil',
    slug: 'moroccan-argan-oil',
    categorySlug: 'fitness-care',
    categoryName: 'Fitness & Care',
    description:
      'Lightweight nourishing argan oil that softens dry hair and beards, tames frizz, and adds natural shine without sticky residue.',
    images: [
      'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 1399,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Dropper Bottle',
      capacity: '60ml',
      warranty: 'Sealed inspection',
      voltage: 'N/A',
      color: 'Amber Oil',
    },
  },
  {
    id: 'au-1',
    title: 'Car Dashboard Phone Holder (360°)',
    slug: 'car-dashboard-phone-holder',
    categorySlug: 'car-bike',
    categoryName: 'Car & Bike',
    description:
      'Strong suction lock dashboard and windshield phone mount with 360-degree rotation for safe navigation on Karachi roads.',
    images: [
      '/products/car-phone-holder.jpg',
    ],
    sellingPrice: 690,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'Universal Clamp',
      capacity: '4.7" – 7.0" Phones',
      warranty: '7-day checking warranty',
      voltage: 'N/A',
      color: 'Matte Black',
    },
  },
  {
    id: 'au-2',
    title: 'Bike Cover (70 / 125cc Waterproof)',
    slug: 'bike-cover-70-125cc',
    categorySlug: 'car-bike',
    categoryName: 'Car & Bike',
    description:
      'Durable dust- and rain-resistant motorcycle body cover tailored for CD70, CG125, and standard commuter bikes.',
    images: [
      '/products/bike-cover.jpg',
    ],
    sellingPrice: 990,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: false,
    specs: {
      wattage: 'Water Resistant',
      capacity: '70 / 125cc Fit',
      warranty: '7-day checking warranty',
      voltage: 'N/A',
      color: 'Silver / Black',
    },
  },
  {
    id: 'hk-5',
    title: 'Portable USB Juicer Blender Cup',
    slug: 'portable-usb-juicer-blender',
    categorySlug: 'home-kitchen',
    categoryName: 'Home & Kitchen',
    description:
      'Rechargeable 6-blade travel blender bottle for quick mango shakes, smoothies, and protein drinks at home, gym, or office.',
    images: [
      'https://images.unsplash.com/photo-1622480916113-9000ac49b79d?auto=format&fit=crop&w=1000&q=85',
    ],
    sellingPrice: 1450,
    stockStatus: 'in_stock',
    deliveryCharge: 200,
    isBestSeller: false,
    isNewArrival: true,
    specs: {
      wattage: 'USB Rechargeable',
      capacity: '380ml Cup',
      warranty: '7-day checking warranty',
      voltage: '5V Charging',
      color: 'Pastel / Clear',
    },
  },
  {
    id: 'hk-6',
    title: 'Kitchen Manual Drum Chopper',
    slug: 'kitchen-manual-drum-chopper',
    categorySlug: 'home-kitchen',
    categoryName: 'Home & Kitchen',
    description:
      'Hand-crank rotating drum cutter & grater with 3 interchangeable stainless steel blades for slicing, shredding, and grating vegetables, cheese, and nuts — zero electricity needed.',
    images: [
      '/products/chopper.jpg',
    ],
    wholesaleCost: 830,
    sellingPrice: 1299,
    stockStatus: 'in_stock',
    deliveryCharge: 250,
    isBestSeller: true,
    isNewArrival: true,
    specs: {
      wattage: 'Manual (No Power)',
      capacity: '3 Steel Drum Blades',
      warranty: '7-day checking warranty',
      voltage: 'N/A',
      color: 'Green / Clear',
    },
  },
];

export const STOCK_LABELS: Record<StockStatus, { label: string; className: string }> = {
  in_stock: {
    label: 'In Stock',
    className: 'bg-[#C8F558] text-[#0E0E0E]',
  },
  pre_order: {
    label: 'Pre-Order',
    className: 'bg-[#DC8B52] text-[#0E0E0E]',
  },
  out_of_stock: {
    label: 'Out of Stock',
    className: 'bg-[#F2EBEB] text-[#7D2E2E]',
  },
};
