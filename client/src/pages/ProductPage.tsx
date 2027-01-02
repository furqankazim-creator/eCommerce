import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Gauge,
  MessageCircle,
  Minus,
  PackageCheck,
  Play,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Zap,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { BRAND, buildWhatsAppLink, formatPrice } from '../config/brand';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const product = PRODUCTS.find((p) => p.slug === slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSelectedImage(0);
    setQty(1);
    if (product) {
      document.title = `${product.title} — ${BRAND.name}`;
    }
  }, [product]);

  if (!product) {
    return (
      <section className="lime-aura-hero w-full px-5 py-24 text-center sm:px-8">
        <div className="neo-card mx-auto max-w-lg p-10">
          <h1 className="font-heading text-3xl font-extrabold text-[#0E0E0E]">
            Product not found
          </h1>
          <p className="mt-2 text-sm text-[#555555]">
            The product you are looking for may have been moved or removed.
          </p>
          <Link to="/shop" className="btn-primary mt-6">
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  ).slice(0, 4);
  const fallbackRelated =
    related.length > 0
      ? related
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleOrderNow = () => {
    addItem(product, qty);
    navigate('/cart');
  };

  const isOutOfStock = product.stockStatus === 'out_of_stock';

  return (
    <div className="w-full bg-white pb-20 text-[#0E0E0E] lg:pb-0">
      <div className="mx-auto max-w-[1280px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#0E0E0E]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#0E0E0E] transition hover:border-[#0E0E0E] hover:bg-[#C8F558]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Shop
        </Link>

        <div className="mt-7 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Gallery */}
          <div className="lg:col-span-6">
            <div className="neo-card overflow-hidden bg-[#F4F5F2] p-3">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.title}
                className="aspect-square w-full rounded-xl object-cover"
              />
            </div>

            {(product.images.length > 1 || product.videoUrl) && (
              <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-[1.5px] transition ${
                      selectedImage === idx
                        ? 'border-[#0E0E0E] ring-2 ring-[#C8F558]'
                        : 'border-[#0E0E0E]/25 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
                {product.videoUrl && (
                  <a
                    href={product.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#C8F558] text-xs font-bold text-[#0E0E0E]"
                  >
                    <Play className="h-5 w-5" />
                    <span className="mt-0.5">Video</span>
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to={`/shop?category=${product.categorySlug}`}
                className="text-xs font-bold uppercase tracking-wider text-[#555555] hover:text-[#0E0E0E]"
              >
                {product.categoryName}
              </Link>
              <span
                className={`inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#0E0E0E] px-2.5 py-0.5 text-[10.5px] font-bold uppercase ${
                  product.stockStatus === 'in_stock'
                    ? 'bg-[#C8F558] text-[#0E0E0E]'
                    : product.stockStatus === 'pre_order'
                      ? 'bg-[#DC8B52] text-[#0E0E0E]'
                      : 'bg-[#F2EBEB] text-[#7D2E2E]'
                }`}
              >
                <PackageCheck className="h-3 w-3" />
                {product.stockStatus === 'in_stock'
                  ? 'In Stock'
                  : product.stockStatus === 'pre_order'
                    ? 'Pre-Order'
                    : 'Out of Stock'}
              </span>
            </div>

            <h1 className="mt-3 font-heading text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[#0E0E0E] sm:text-4xl">
              {product.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <p className="font-heading text-3xl font-extrabold text-[#0E0E0E]">
                {formatPrice(product.sellingPrice)}
              </p>
              <span className="rounded-full border border-[#0E0E0E]/20 bg-[#F4F5F2] px-3 py-1 text-xs font-semibold text-[#333333]">
                Delivery {formatPrice(product.deliveryCharge)} · Free above{' '}
                {formatPrice(BRAND.freeDeliveryThreshold)}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#444444] sm:text-[15px]">
              {product.description}
            </p>

            {/* Quick Spec Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-[#0E0E0E] bg-[#F4F5F2] px-3 py-1.5 text-xs font-bold">
                <Zap className="h-3.5 w-3.5" />
                {product.specs.wattage}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border-[1.5px] border-[#0E0E0E] bg-[#F4F5F2] px-3 py-1.5 text-xs font-bold">
                <Gauge className="h-3.5 w-3.5" />
                {product.specs.capacity}
              </span>
            </div>

            {/* Quantity + Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-xl border-[1.5px] border-[#0E0E0E] bg-white shadow-[0_3px_0_#0E0E0E]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 hover:bg-[#C8F558] rounded-l-[10px]"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-10 text-center text-sm font-extrabold">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="p-3 hover:bg-[#C8F558] rounded-r-[10px]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleOrderNow}
                disabled={isOutOfStock}
                className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Order Now · {formatPrice(product.sellingPrice * qty)}
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
              >
                {added ? (
                  <Check className="h-4 w-4 text-[#2B8A44]" />
                ) : (
                  <ShoppingBag className="h-4 w-4" />
                )}
                {added ? 'Added' : 'Add'}
              </button>
            </div>

            <a
              href={buildWhatsAppLink(
                `Salam! I want to order ${qty}× "${product.title}" (${formatPrice(
                  product.sellingPrice * qty
                )}) in Karachi from ${BRAND.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] px-6 py-3 text-sm font-bold text-[#C8F558] transition hover:bg-[#C8F558] hover:text-[#0E0E0E]"
            >
              <MessageCircle className="h-4 w-4" />
              Ask Video or Order on WhatsApp
            </a>

            {/* Specifications Table */}
            <div className="neo-card mt-8 p-5 sm:p-6">
              <h2 className="font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-[#0E0E0E]">
                Specifications
              </h2>
              <dl className="mt-4 divide-y divide-[#0E0E0E]/12 text-xs sm:text-sm">
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#555555]">Power / Material</dt>
                  <dd className="font-bold text-[#0E0E0E]">{product.specs.wattage}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#555555]">Size / Capacity</dt>
                  <dd className="font-bold text-[#0E0E0E]">{product.specs.capacity}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#555555]">Voltage</dt>
                  <dd className="font-bold text-[#0E0E0E]">{product.specs.voltage}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#555555]">Color</dt>
                  <dd className="font-bold text-[#0E0E0E]">{product.specs.color}</dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#555555]">Warranty</dt>
                  <dd className="text-right font-bold text-[#0E0E0E]">
                    {product.specs.warranty}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[#555555]">Delivery (Karachi Only)</dt>
                  <dd className="font-bold text-[#0E0E0E]">
                    {formatPrice(product.deliveryCharge)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-2 rounded-xl border border-[#0E0E0E]/15 bg-[#F4F5F2] px-3.5 py-2.5 text-xs font-semibold text-[#0E0E0E]">
                <Truck className="h-4 w-4 shrink-0" />
                1–2 working days delivery in Karachi
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-[#0E0E0E]/15 bg-[#F4F5F2] px-3.5 py-2.5 text-xs font-semibold text-[#0E0E0E]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                Checked before dispatch
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-heading text-2xl font-extrabold sm:text-3xl">
              Related Products
            </h2>
            <Link
              to="/shop"
              className="text-xs font-bold underline decoration-[#C8F558] decoration-[3px] underline-offset-4 sm:text-sm"
            >
              View All →
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {fallbackRelated.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>

      {/* Sticky Mobile Order Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t-2 border-[#0E0E0E] bg-white px-4 py-3 shadow-lg lg:hidden">
        <div>
          <p className="text-[10px] font-bold uppercase text-[#555555]">
            Total ({qty})
          </p>
          <p className="font-heading text-lg font-extrabold leading-none">
            {formatPrice(product.sellingPrice * qty)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleOrderNow}
          disabled={isOutOfStock}
          className="btn-primary px-5 py-2.5 text-xs disabled:opacity-50"
        >
          Order Now (COD)
        </button>
      </div>
    </div>
  );
}
