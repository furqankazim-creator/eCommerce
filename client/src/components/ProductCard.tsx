import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Clock,
  Gauge,
  PackageCheck,
  Plus,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import { formatPrice } from '../config/brand';
import { Product } from '../data/catalog';
import { useCart } from '../context/CartContext';

export function ProductCard({
  product,
  badge,
}: {
  product: Product;
  badge?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stockStatus === 'out_of_stock') return;
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const pillLabel =
    badge ||
    (product.stockStatus === 'pre_order'
      ? 'Pre-Order'
      : product.isNewArrival
        ? 'New'
        : product.isBestSeller
          ? 'Popular'
          : undefined);

  return (
    <Link
      to={`/product/${product.slug}`}
      className="neo-card group flex flex-col overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-[4/3.8] w-full overflow-hidden border-b-[1.5px] border-[#0E0E0E] bg-[#F4F5F2]">
        <img
          src={product.images[0]}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {pillLabel && (
          <span
            className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#0E0E0E] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
              pillLabel === 'Popular' || pillLabel === 'Bestseller'
                ? 'bg-[#C8F558] text-[#0E0E0E]'
                : pillLabel === 'Pre-Order'
                  ? 'bg-[#DC8B52] text-[#0E0E0E]'
                  : 'bg-[#53C66E] text-[#0E0E0E]'
            }`}
          >
            {pillLabel}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#555555]">
            {product.categoryName}
          </p>
          <h3 className="mt-1 line-clamp-2 font-heading text-[15px] font-bold leading-snug text-[#0E0E0E]">
            {product.title}
          </h3>

          {/* Framed Icon Spec Chips */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md border border-[#0E0E0E]/15 bg-[#F4F5F2] px-2 py-0.5 text-[10.5px] font-semibold text-[#0E0E0E]">
              <Zap className="h-3 w-3 stroke-[2.2]" />
              {product.specs.wattage}
            </span>
            <span className="inline-flex items-center gap-1 rounded-md border border-[#0E0E0E]/15 bg-[#F4F5F2] px-2 py-0.5 text-[10.5px] font-semibold text-[#0E0E0E]">
              <Gauge className="h-3 w-3 stroke-[2.2]" />
              {product.specs.capacity}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#0E0E0E]/10 pt-3">
          <div>
            <p className="font-heading text-base font-extrabold text-[#0E0E0E]">
              {formatPrice(product.sellingPrice)}
            </p>
            <p className="mt-0.5 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#555555]">
              {product.stockStatus === 'in_stock' ? (
                <>
                  <PackageCheck className="h-3 w-3 text-[#2B8A44]" />
                  In Stock · COD
                </>
              ) : product.stockStatus === 'pre_order' ? (
                <>
                  <Clock className="h-3 w-3 text-[#A85D32]" />
                  Pre-Order
                </>
              ) : (
                'Out of Stock'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={product.stockStatus === 'out_of_stock'}
            aria-label={`Add ${product.title} to cart`}
            className={`inline-flex h-9 items-center gap-1 rounded-full border-[1.5px] border-[#0E0E0E] px-3 text-xs font-bold transition ${
              added
                ? 'bg-[#C8F558] text-[#0E0E0E]'
                : 'bg-[#0E0E0E] text-white hover:bg-[#C8F558] hover:text-[#0E0E0E] disabled:cursor-not-allowed disabled:opacity-40'
            }`}
          >
            {added ? (
              <Check className="h-3.5 w-3.5 stroke-[2.5]" />
            ) : (
              <>
                <ShoppingBag className="h-3.5 w-3.5" />
                <Plus className="h-3 w-3 stroke-[2.5]" />
              </>
            )}
          </button>
        </div>
      </div>
    </Link>
  );
}
