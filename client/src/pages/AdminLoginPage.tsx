import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  Box,
  LayoutDashboard,
  Lock,
  LogOut,
  Plus,
  ShoppingBag,
  TrendingUp,
  Users,
} from 'lucide-react';
import { BRAND, formatPrice } from '../config/brand';
import { PRODUCTS, Product } from '../data/catalog';

type Tab = 'dashboard' | 'products' | 'orders' | 'customers';
type OrderStatus =
  | 'New'
  | 'Confirmed'
  | 'Packed'
  | 'Shipped'
  | 'Delivered'
  | 'Returned'
  | 'Cancelled';

interface PreviewOrder {
  orderNumber: string;
  customer: string;
  phone: string;
  area: string;
  itemsSummary: string;
  total: number;
  profit: number;
  status: OrderStatus;
  trackingNumber: string;
  notes: string;
}

const STATUS_OPTIONS: OrderStatus[] = [
  'New',
  'Confirmed',
  'Packed',
  'Shipped',
  'Delivered',
  'Returned',
  'Cancelled',
];

const INITIAL_ORDERS: PreviewOrder[] = [
  {
    orderNumber: 'ORD-2026-1042',
    customer: 'Ayesha Khan',
    phone: '03001234567',
    area: 'Gulshan-e-Iqbal',
    itemsSummary: '1× Stainless Steel Kettle 1.8L',
    total: 2740,
    profit: 1040,
    status: 'New',
    trackingNumber: '',
    notes: 'Call before 3 PM',
  },
  {
    orderNumber: 'ORD-2026-1041',
    customer: 'Usman Tariq',
    phone: '03219876543',
    area: 'DHA Phase 6',
    itemsSummary: '1× Electric Meat Chopper 2L',
    total: 4190,
    profit: 1590,
    status: 'Shipped',
    trackingNumber: 'KHI-88412',
    notes: 'Rider assigned',
  },
  {
    orderNumber: 'ORD-2026-1039',
    customer: 'Sana Ahmed',
    phone: '03335551122',
    area: 'North Nazimabad',
    itemsSummary: '1× Sandwich Maker 2-Slice',
    total: 3240,
    profit: 1140,
    status: 'Delivered',
    trackingNumber: 'KHI-88390',
    notes: 'Paid COD',
  },
  {
    orderNumber: 'ORD-2026-1036',
    customer: 'Bilal Raza',
    phone: '03124449988',
    area: 'Malir',
    itemsSummary: '1× Glass Kettle 1.7L',
    total: 3700,
    profit: 1350,
    status: 'Returned',
    trackingNumber: 'KHI-88340',
    notes: 'Phone unreachable',
  },
];

const DEMO_CUSTOMERS = [
  { name: 'Ayesha Khan', phone: '03001234567', area: 'Gulshan-e-Iqbal', orders: 2, refused: 0, spent: 5480 },
  { name: 'Usman Tariq', phone: '03219876543', area: 'DHA Phase 6', orders: 1, refused: 0, spent: 4190 },
  { name: 'Sana Ahmed', phone: '03335551122', area: 'North Nazimabad', orders: 3, refused: 0, spent: 9650 },
  { name: 'Bilal Raza', phone: '03124449988', area: 'Malir', orders: 1, refused: 1, spent: 0 },
];

export function AdminLoginPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [tab, setTab] = useState<Tab>('dashboard');
  const [orders, setOrders] = useState<PreviewOrder[]>(INITIAL_ORDERS);
  const [productList, setProductList] = useState<Product[]>(PRODUCTS);
  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (
      email.trim().toLowerCase() === 'admin@example.com' &&
      password === 'ChangeMe123!'
    ) {
      setLoggedIn(true);
    } else {
      setLoginError('Invalid email or password. Use admin@example.com / ChangeMe123!');
    }
  };

  const updateOrderStatus = (orderNumber: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, status } : o))
    );
  };

  const updateTracking = (orderNumber: string, trackingNumber: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.orderNumber === orderNumber ? { ...o, trackingNumber } : o
      )
    );
  };

  const handleQuickAddProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !Number(newPrice)) return;
    const item: Product = {
      id: `local-${Date.now()}`,
      title: newTitle.trim(),
      slug: newTitle.toLowerCase().replace(/\s+/g, '-'),
      categorySlug: 'electric-kettles',
      categoryName: 'Electric Kettles',
      description: 'Preview product added in Admin UI (connects to MongoDB in Phase 2).',
      images: [PRODUCTS[0].images[0]],
      sellingPrice: Number(newPrice),
      stockStatus: 'in_stock',
      deliveryCharge: BRAND.defaultDeliveryFee,
      isBestSeller: false,
      isNewArrival: true,
      specs: {
        wattage: '1500W',
        capacity: '1.8L',
        warranty: '7-day checking warranty',
        voltage: '220-240V / 50Hz',
        color: 'Steel',
      },
    };
    setProductList((prev) => [item, ...prev]);
    setNewTitle('');
    setNewPrice('');
  };

  if (!loggedIn) {
    return (
      <section className="lime-aura-hero w-full px-5 py-16 sm:px-8 sm:py-24">
        <div className="neo-card mx-auto max-w-md p-8 sm:p-10">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#C8F558] shadow-[0_3px_0_#0E0E0E]">
            <Lock className="h-5 w-5 text-[#0E0E0E]" />
          </div>
          <h1 className="mt-5 font-heading text-3xl font-extrabold">Admin Login</h1>
          <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">
            Sign in to preview the {BRAND.name} dashboard. Live JWT + bcrypt MongoDB authentication connects in Phase 2.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            {loginError && (
              <div className="rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#FFE4D6] px-4 py-2.5 text-xs font-bold">
                {loginError}
              </div>
            )}
            <div className="rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#C8F558]/60 px-4 py-2.5 text-[11px] leading-relaxed">
              <p className="font-bold">Preview Credentials (matches server/.env.example):</p>
              <p>Email: <strong>admin@example.com</strong></p>
              <p>Password: <strong>ChangeMe123!</strong></p>
            </div>
            <div>
              <label htmlFor="adminEmail" className="mb-1.5 block text-xs font-bold">
                Email
              </label>
              <input
                id="adminEmail"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="adminPass" className="mb-1.5 block text-xs font-bold">
                Password
              </label>
              <input
                id="adminPass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="ChangeMe123!"
                className="input-field"
              />
            </div>
            <button type="submit" className="btn-primary w-full">
              Open Admin Dashboard
            </button>
          </form>
        </div>
      </section>
    );
  }

  const newCount = orders.filter((o) => o.status === 'New').length;
  const returnsCount = orders.filter((o) => o.status === 'Returned').length;
  const salesTotal = orders
    .filter((o) => o.status !== 'Returned' && o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  const profitTotal = orders
    .filter((o) => o.status !== 'Returned' && o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.profit, 0);

  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      <section className="lime-aura-hero w-full pb-10 pt-8">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div>
            <span className="inline-flex rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider">
              Admin Preview Mode
            </span>
            <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
              {BRAND.name} Control Panel
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setLoggedIn(false)}
            className="btn-secondary py-2 text-xs"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="mx-auto mt-6 flex max-w-[1280px] flex-wrap gap-2 px-5 sm:px-8 lg:px-12">
          {(
            [
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
              { id: 'products', label: `Products (${productList.length})`, icon: Box },
              { id: 'customers', label: 'Customers', icon: Users },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0E0E0E] px-4 py-2 text-xs font-bold transition ${
                tab === id
                  ? 'bg-[#0E0E0E] text-[#C8F558]'
                  : 'bg-white text-[#0E0E0E] hover:bg-[#C8F558]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 lg:px-12">
        {/* DASHBOARD */}
        {tab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="neo-card !bg-[#C8F558] p-6">
                <p className="text-[11px] font-bold uppercase tracking-wider">New Orders</p>
                <p className="mt-2 font-heading text-4xl font-extrabold">{newCount}</p>
                <p className="mt-1 text-xs font-medium">Awaiting confirmation call</p>
              </div>
              <div className="neo-card !bg-[#53C66E] p-6">
                <p className="text-[11px] font-bold uppercase tracking-wider">Total Sales</p>
                <p className="mt-2 font-heading text-3xl font-extrabold">
                  {formatPrice(salesTotal)}
                </p>
                <p className="mt-1 text-xs font-medium">Active + delivered COD</p>
              </div>
              <div className="neo-card p-6">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-wider">Est. Profit</p>
                  <TrendingUp className="h-4 w-4" />
                </div>
                <p className="mt-2 font-heading text-3xl font-extrabold">
                  {formatPrice(profitTotal)}
                </p>
                <p className="mt-1 text-xs text-[#555555]">Based on wholesale cost</p>
              </div>
              <div className="neo-card !bg-[#DC8B52] p-6">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-bold uppercase tracking-wider">Returns</p>
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <p className="mt-2 font-heading text-4xl font-extrabold">{returnsCount}</p>
                <p className="mt-1 text-xs font-medium">Refused / returned parcels</p>
              </div>
            </div>

            <div className="neo-card p-6">
              <h2 className="font-heading text-xl font-extrabold">Recent Karachi Orders</h2>
              <p className="mt-1 text-xs text-[#555555]">
                Demo preview rows — switch to the Orders tab to update status & tracking.
              </p>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-xs">
                  <thead className="border-b-[1.5px] border-[#0E0E0E] uppercase tracking-wider">
                    <tr>
                      <th className="py-2.5 pr-4">Order</th>
                      <th className="py-2.5 pr-4">Customer</th>
                      <th className="py-2.5 pr-4">Area</th>
                      <th className="py-2.5 pr-4">Total</th>
                      <th className="py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0E0E0E]/15">
                    {orders.map((o) => (
                      <tr key={o.orderNumber}>
                        <td className="py-3 pr-4 font-bold">{o.orderNumber}</td>
                        <td className="py-3 pr-4">{o.customer}</td>
                        <td className="py-3 pr-4 text-[#555555]">{o.area}</td>
                        <td className="py-3 pr-4 font-bold">{formatPrice(o.total)}</td>
                        <td className="py-3">
                          <span className="rounded-full border border-[#0E0E0E] bg-[#C8F558] px-2.5 py-0.5 text-[10.5px] font-bold">
                            {o.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS */}
        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.map((o) => (
              <div key={o.orderNumber} className="neo-card p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-heading text-base font-extrabold">
                      {o.orderNumber} · {o.customer}
                    </p>
                    <p className="text-xs text-[#555555]">
                      {o.phone} · {o.area}, Karachi · {o.itemsSummary}
                    </p>
                    <p className="mt-1 text-xs font-semibold">
                      Total: {formatPrice(o.total)} (Est. profit {formatPrice(o.profit)})
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Status for ${o.orderNumber}`}
                      value={o.status}
                      onChange={(e) =>
                        updateOrderStatus(o.orderNumber, e.target.value as OrderStatus)
                      }
                      className="rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-3 py-1.5 text-xs font-bold"
                    >
                      {STATUS_OPTIONS.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                    <input
                      type="text"
                      value={o.trackingNumber}
                      onChange={(e) => updateTracking(o.orderNumber, e.target.value)}
                      placeholder="Courier tracking #"
                      className="rounded-full border-[1.5px] border-[#0E0E0E] px-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PRODUCTS */}
        {tab === 'products' && (
          <div className="space-y-6">
            {/* Wholesale Profit & Margin Tracker (Starting 10 Items) */}
            <div className="neo-card overflow-x-auto p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="inline-flex rounded-full border border-[#0E0E0E] bg-[#C8F558] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    Starting 10 Profit Sheet
                  </span>
                  <h2 className="mt-2 font-heading text-xl font-extrabold">
                    Wholesale Cost vs Selling Price
                  </h2>
                </div>
                <p className="max-w-sm text-[11px] text-[#555555]">
                  Gross profit excludes packaging, rider fee &amp; COD returns. Est. net profit shown at ~50% of gross.
                </p>
              </div>
              <table className="mt-4 w-full min-w-[680px] text-left text-xs">
                <thead className="border-b-[1.5px] border-[#0E0E0E] uppercase tracking-wider">
                  <tr>
                    <th className="py-2.5 pr-4">Item</th>
                    <th className="py-2.5 pr-4">Wholesale</th>
                    <th className="py-2.5 pr-4">Sell (PKR)</th>
                    <th className="py-2.5 pr-4">Gross Profit</th>
                    <th className="py-2.5 pr-4">Margin</th>
                    <th className="py-2.5">Est. Net (~50%)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0E0E0E]/15">
                  {productList
                    .filter((p) => typeof p.wholesaleCost === 'number')
                    .map((p) => {
                      const buy = p.wholesaleCost || 0;
                      const gross = p.sellingPrice - buy;
                      const margin = buy > 0 ? Math.round((gross / buy) * 100) : 0;
                      const estNet = Math.round(gross * 0.5);
                      return (
                        <tr key={`profit-${p.id}`} className="hover:bg-[#F7F9F0]">
                          <td className="py-3 pr-4 font-bold">{p.title}</td>
                          <td className="py-3 pr-4 text-[#555555]">{formatPrice(buy)}</td>
                          <td className="py-3 pr-4 font-bold">{formatPrice(p.sellingPrice)}</td>
                          <td className="py-3 pr-4 font-bold text-[#2B8A44]">
                            {formatPrice(gross)}
                          </td>
                          <td className="py-3 pr-4">
                            <span className="rounded-full border border-[#0E0E0E] bg-[#C8F558] px-2 py-0.5 text-[10.5px] font-bold">
                              {margin}%
                            </span>
                          </td>
                          <td className="py-3 font-extrabold">{formatPrice(estNet)}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>

            <form
              onSubmit={handleQuickAddProduct}
              className="neo-card flex flex-wrap items-end gap-3 !bg-[#F4F5F2] p-5"
            >
              <div className="min-w-[220px] flex-1">
                <label className="mb-1 block text-xs font-bold">Quick Add Product</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Electric Egg Boiler"
                  className="input-field py-2 text-xs"
                />
              </div>
              <div className="w-36">
                <label className="mb-1 block text-xs font-bold">Price (PKR)</label>
                <input
                  type="number"
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  placeholder="2490"
                  className="input-field py-2 text-xs"
                />
              </div>
              <button type="submit" className="btn-primary py-2.5 text-xs">
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {productList.map((p) => (
                <div key={p.id} className="neo-card flex gap-3 p-4">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="h-20 w-20 shrink-0 rounded-xl border border-[#0E0E0E] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-heading text-sm font-bold">{p.title}</p>
                    <p className="text-xs text-[#555555]">{p.categoryName}</p>
                    <p className="mt-1 font-heading text-sm font-extrabold">
                      {formatPrice(p.sellingPrice)}
                    </p>
                    <span className="mt-1 inline-block rounded-full border border-[#0E0E0E] bg-[#C8F558] px-2 py-0.5 text-[10px] font-bold uppercase">
                      {p.stockStatus.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CUSTOMERS */}
        {tab === 'customers' && (
          <div className="neo-card overflow-x-auto p-6">
            <h2 className="font-heading text-xl font-extrabold">Customers &amp; Refused Parcels</h2>
            <table className="mt-4 w-full min-w-[600px] text-left text-xs">
              <thead className="border-b-[1.5px] border-[#0E0E0E] uppercase tracking-wider">
                <tr>
                  <th className="py-2.5 pr-4">Name</th>
                  <th className="py-2.5 pr-4">Mobile</th>
                  <th className="py-2.5 pr-4">Karachi Area</th>
                  <th className="py-2.5 pr-4">Orders</th>
                  <th className="py-2.5 pr-4">Refused</th>
                  <th className="py-2.5">Total Spent</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0E0E0E]/15">
                {DEMO_CUSTOMERS.map((c) => (
                  <tr key={c.phone}>
                    <td className="py-3 pr-4 font-bold">{c.name}</td>
                    <td className="py-3 pr-4">{c.phone}</td>
                    <td className="py-3 pr-4 text-[#555555]">{c.area}</td>
                    <td className="py-3 pr-4 font-semibold">{c.orders}</td>
                    <td className="py-3 pr-4">
                      <span
                        className={`rounded-full border border-[#0E0E0E] px-2.5 py-0.5 text-[10.5px] font-bold ${
                          c.refused > 0 ? 'bg-[#DC8B52]' : 'bg-[#53C66E]'
                        }`}
                      >
                        {c.refused}
                      </span>
                    </td>
                    <td className="py-3 font-bold">{formatPrice(c.spent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
