import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Play,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { PRODUCTS, STOCK_LABELS } from '../data/catalog';
import { BRAND, buildWhatsAppLink, formatPrice } from '../config/brand';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  const product = PRODUCTS.find((p) => p.slug === slug);
  const [selectedImage, setSelectedImage] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-heading text-2xl font-semibold">Product not found</h1>
        <p className="mt-2 text-sm text-brand-muted">
          The product you are looking for may have been moved or removed.
        </p>
        <Link to="/shop" className="btn-primary mt-6">
          Back to Shop
        </Link>
      </section>
    );
  }

  const stock = STOCK_LABELS[product.stockStatus];
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  ).slice(0, 3);
  const fallbackRelated =
    related.length > 0
      ? related
      : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleOrderNow = () => {
    addItem(product, 1);
    navigate('/cart');
  };

  return (
    <div className="mx-auto max-w-[1380px] px-5 py-8 sm:px-8 sm:py-12 lg:px-12">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1.5 text-sm text-brand-muted hover:text-brand-green"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Gallery */}
        <div>
          <div className="overflow-hidden rounded-3xl border border-brand-border bg-[#EFEEEA]">
            <img
              src={product.images[selectedImage] || product.images[0]}
              alt={product.title}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          {(product.images.length > 1 || product.videoUrl) && (
            <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border transition ${
                    selectedImage === idx
                      ? 'border-brand-green ring-1 ring-brand-green'
                      : 'border-brand-border opacity-80 hover:opacity-100'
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
                  className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border border-brand-border bg-white text-xs text-brand-green hover:border-brand-green"
                >
                  <Play className="h-5 w-5" />
                  <span className="mt-1">Video</span>
                </a>
              )}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-widest text-brand-muted">
              {product.categoryName}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${stock.className}`}
            >
              {stock.label}
            </span>
          </div>

          <h1 className="mt-3 font-heading text-3xl font-semibold leading-tight sm:text-4xl">
            {product.title}
          </h1>

          <p className="mt-4 font-heading text-3xl font-extrabold text-[#0E0E0E]">
            {formatPrice(product.sellingPrice)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-brand-muted sm:text-base">
            {product.description}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleOrderNow}
              disabled={product.stockStatus === 'out_of_stock'}
              className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Order Now (Cash on Delivery)
            </button>
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stockStatus === 'out_of_stock'}
              className="btn-secondary disabled:cursor-not-allowed disabled:opacity-50"
            >
              {added ? <Check className="h-4 w-4 text-brand-green" /> : <ShoppingBag className="h-4 w-4" />}
              {added ? 'Added' : 'Add to Cart'}
            </button>
          </div>

          <a
            href={buildWhatsAppLink(
              `Salam! I want to order "${product.title}" (${formatPrice(product.sellingPrice)}) from ${BRAND.name}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] px-6 py-3 text-sm font-bold text-[#C8F558] transition hover:bg-[#C8F558] hover:text-[#0E0E0E]"
          >
            <MessageCircle className="h-4 w-4" />
            Ask or Order on WhatsApp
          </a>

          {/* Specs Table */}
          <div className="mt-10 rounded-2xl border border-brand-border bg-white p-5">
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-brand-ink">
              Specifications
            </h2>
            <dl className="mt-4 divide-y divide-brand-border text-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-brand-muted">Wattage</dt>
                <dd className="font-medium text-brand-ink">{product.specs.wattage}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-brand-muted">Capacity</dt>
                <dd className="font-medium text-brand-ink">{product.specs.capacity}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-brand-muted">Voltage</dt>
                <dd className="font-medium text-brand-ink">{product.specs.voltage}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-brand-muted">Color</dt>
                <dd className="font-medium text-brand-ink">{product.specs.color}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-brand-muted">Warranty</dt>
                <dd className="text-right font-medium text-brand-ink">
                  {product.specs.warranty}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-brand-muted">Delivery Charge</dt>
                <dd className="font-medium text-brand-ink">
                  {formatPrice(product.deliveryCharge)} (free above{' '}
                  {formatPrice(BRAND.freeDeliveryThreshold)})
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-2.5 text-xs text-brand-muted">
              <Truck className="h-4 w-4 text-brand-green" />
              1–2 working days delivery in Karachi
            </div>
            <div className="flex items-center gap-2.5 text-xs text-brand-muted">
              <ShieldCheck className="h-4 w-4 text-brand-green" />
              Tested before dispatch
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20">
        <h2 className="font-heading text-2xl font-semibold">Related products</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-4 lg:gap-6">
          {fallbackRelated.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
