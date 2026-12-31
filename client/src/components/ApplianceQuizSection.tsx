import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { formatPrice } from '../config/brand';
import { PRODUCTS } from '../data/catalog';

const NEEDS = [
  { id: 'tea', label: 'Daily Tea & Hot Water', slug: 'stainless-steel-electric-kettle-18l' },
  { id: 'prep', label: 'Keema, Onions & Chutney', slug: 'electric-meat-vegetable-chopper-2l' },
  { id: 'breakfast', label: 'Quick Crispy Sandwiches', slug: 'non-stick-2-slice-sandwich-maker' },
  { id: 'clothes', label: 'Wrinkle-Free Clothes', slug: 'ceramic-soleplate-steam-iron-2200w' },
];

const PRIORITIES = [
  { id: 'budget', label: 'Best Value Under Rs. 3,000' },
  { id: 'power', label: 'Higher Power / Capacity' },
  { id: 'style', label: 'Clean Modern Look' },
];

export function ApplianceQuizSection() {
  const [need, setNeed] = useState<string | null>(null);
  const [priority, setPriority] = useState<string | null>(null);

  const selectedNeed = NEEDS.find((n) => n.id === need);
  const recommended =
    selectedNeed && priority
      ? PRODUCTS.find((p) => p.slug === selectedNeed.slug) || PRODUCTS[0]
      : null;

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12">
      <div className="neo-card overflow-hidden !bg-[#DC8B52] p-7 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#0E0E0E] bg-white px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Finder
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold leading-tight text-[#0E0E0E] sm:text-4xl">
              Find Your Right Appliance in 2 Clicks
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#0E0E0E]/85 sm:text-sm">
              Pick what you use most at home and we&apos;ll match the best option from our catalog with honest specs.
            </p>

            {/* Step 1 */}
            <div className="mt-6">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0E0E0E]">
                1. What do you need help with?
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {NEEDS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setNeed(opt.id)}
                    className={`rounded-full border-[1.5px] border-[#0E0E0E] px-3.5 py-2 text-xs font-bold transition ${
                      need === opt.id
                        ? 'bg-[#0E0E0E] text-[#C8F558]'
                        : 'bg-white text-[#0E0E0E] hover:bg-[#C8F558]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2 */}
            <div className="mt-5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0E0E0E]">
                2. What matters most to you?
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {PRIORITIES.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPriority(opt.id)}
                    className={`rounded-full border-[1.5px] border-[#0E0E0E] px-3.5 py-2 text-xs font-bold transition ${
                      priority === opt.id
                        ? 'bg-[#0E0E0E] text-[#C8F558]'
                        : 'bg-white text-[#0E0E0E] hover:bg-[#C8F558]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-6">
            {recommended ? (
              <div className="neo-card flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
                <img
                  src={recommended.images[0]}
                  alt={recommended.title}
                  className="h-44 w-full shrink-0 rounded-xl border-[1.5px] border-[#0E0E0E] object-cover sm:w-44"
                />
                <div className="flex-1">
                  <span className="inline-block rounded-full border border-[#0E0E0E] bg-[#C8F558] px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    Recommended Match
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-extrabold leading-snug">
                    {recommended.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#555555]">
                    {recommended.specs.wattage} · {recommended.specs.capacity}
                  </p>
                  <p className="mt-2 font-heading text-lg font-extrabold">
                    {formatPrice(recommended.sellingPrice)}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      to={`/product/${recommended.slug}`}
                      className="btn-primary py-2 text-xs"
                    >
                      View Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setNeed(null);
                        setPriority(null);
                      }}
                      className="btn-secondary py-2 text-xs"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Try Again
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border-[1.5px] border-dashed border-[#0E0E0E] bg-white/80 p-8 text-center">
                <Sparkles className="h-8 w-8 text-[#0E0E0E]" />
                <p className="mt-3 font-heading text-lg font-extrabold">
                  Pick both options to see your match
                </p>
                <p className="mt-1 text-xs text-[#555555]">
                  Takes 5 seconds — real catalog products only.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
