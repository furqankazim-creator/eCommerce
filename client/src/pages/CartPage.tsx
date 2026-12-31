import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShieldCheck, Trash2, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BRAND, formatPrice, PAKISTAN_CITIES } from '../config/brand';

export function CartPage() {
  const { items, subtotal, deliveryFee, total, updateQuantity, removeItem, clearCart } =
    useCart();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Gulshan-e-Iqbal');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  const remainingForFree = Math.max(0, BRAND.freeDeliveryThreshold - subtotal);
  const progressPct = Math.min(100, (subtotal / BRAND.freeDeliveryThreshold) * 100);

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^03\d{9}$/.test(cleanPhone) && !/^923\d{9}$/.test(cleanPhone)) {
      setError('Please enter a valid Pakistani mobile number (e.g. 03001234567).');
      return;
    }
    if (address.trim().length < 10) {
      setError('Please enter your complete street address.');
      return;
    }

    const orderNumber = `ORD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const previewOrder = {
      orderNumber,
      name: name.trim(),
      phone: cleanPhone,
      city,
      address: address.trim(),
      subtotal,
      deliveryFee,
      total,
      items: items.map((i) => ({
        title: i.product.title,
        quantity: i.quantity,
        unitPrice: i.product.sellingPrice,
      })),
    };

    try {
      sessionStorage.setItem('last_order_preview', JSON.stringify(previewOrder));
    } catch {
      // ignore
    }

    clearCart();
    navigate(`/order-confirmed/${orderNumber}`);
  };

  if (items.length === 0) {
    return (
      <section className="lime-aura-hero mx-auto w-full px-5 py-24 text-center sm:px-8">
        <div className="neo-card mx-auto max-w-lg p-10">
          <h1 className="font-heading text-3xl font-extrabold">Your cart is empty</h1>
          <p className="mt-3 text-sm text-[#555555]">
            Browse our kitchen and home appliances to place a Cash on Delivery order.
          </p>
          <Link to="/shop" className="btn-primary mt-7">
            Browse Appliances
          </Link>
        </div>
      </section>
    );
  }

  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      {/* Header */}
      <section className="lime-aura-hero w-full pb-12 pt-10 sm:pb-14 sm:pt-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <span className="inline-flex items-center rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider">
            Guest COD Checkout
          </span>
          <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
            Cart &amp; Checkout
          </h1>
          <p className="font-serif-editorial mt-2 text-lg text-[#222222]">
            No account required. Pay Cash on Delivery when your parcel arrives.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 lg:px-12">
        {/* Free Delivery Progress Bar */}
        <div className="neo-card mb-8 !bg-[#F4F5F2] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="inline-flex items-center gap-2">
              <Truck className="h-4 w-4" />
              {remainingForFree === 0
                ? 'You unlocked Free Delivery!'
                : `Add ${formatPrice(remainingForFree)} more for Free Delivery`}
            </span>
            <span>{Math.round(progressPct)}%</span>
          </div>
          <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full border-[1.5px] border-[#0E0E0E] bg-white">
            <div
              className="h-full bg-[#C8F558] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Items */}
          <div className="space-y-4 lg:col-span-7">
            {items.map(({ product, quantity }) => (
              <div key={product.id} className="neo-card flex gap-4 p-4">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="h-24 w-24 shrink-0 rounded-xl border-[1.5px] border-[#0E0E0E] object-cover bg-[#F4F5F2]"
                />
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-heading text-sm font-bold text-[#0E0E0E] hover:underline sm:text-base"
                      >
                        {product.title}
                      </Link>
                      <p className="mt-0.5 text-xs text-[#555555]">
                        {formatPrice(product.sellingPrice)} each · {product.specs.wattage}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.title}`}
                      className="rounded-full border border-[#0E0E0E]/15 p-1.5 text-[#555555] transition hover:border-[#0E0E0E] hover:bg-[#DC8B52] hover:text-[#0E0E0E]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border-[1.5px] border-[#0E0E0E] bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="p-2 hover:bg-[#C8F558] rounded-l-full"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-xs font-extrabold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label="Increase quantity"
                        className="p-2 hover:bg-[#C8F558] rounded-r-full"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="font-heading text-base font-extrabold">
                      {formatPrice(product.sellingPrice * quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Checkout Form */}
          <form
            onSubmit={handleCheckout}
            className="neo-card h-fit p-6 sm:p-8 lg:col-span-5"
          >
            <h2 className="font-heading text-2xl font-extrabold">Delivery Details</h2>

            {error && (
              <div className="mt-4 rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#FFE4D6] px-4 py-3 text-xs font-bold">
                {error}
              </div>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-bold">
                  Full Name *
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ayesha Khan"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-bold">
                  Mobile Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03001234567"
                  className="input-field"
                />
              </div>

              <div>
                <label htmlFor="city" className="mb-1.5 block text-xs font-bold">
                  Karachi Area *
                </label>
                <select
                  id="city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="input-field"
                >
                  {PAKISTAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="address" className="mb-1.5 block text-xs font-bold">
                  Complete Address *
                </label>
                <textarea
                  id="address"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Flat number, street, area, nearest landmark"
                  className="input-field"
                />
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t-[1.5px] border-[#0E0E0E]/15 pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#555555]">Subtotal</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#555555]">Delivery Fee</span>
                <span className="font-semibold">
                  {deliveryFee === 0 ? 'Free' : formatPrice(deliveryFee)}
                </span>
              </div>
              <div className="flex justify-between border-t-[1.5px] border-[#0E0E0E] pt-3 font-heading text-lg font-extrabold">
                <span>Total (COD)</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

            <button type="submit" className="btn-primary mt-6 w-full">
              Confirm Cash on Delivery Order
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-[#555555]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Preview mode · Server-side totals connect in Phase 4
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}
