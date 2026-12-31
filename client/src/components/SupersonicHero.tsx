import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Dumbbell,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Snowflake,
  Truck,
  Utensils,
  Watch,
  Zap,
} from 'lucide-react';
import { BRAND, buildWhatsAppLink, formatPrice } from '../config/brand';
import { PRODUCTS } from '../data/catalog';

interface NicheSlide {
  id: string;
  num: string;
  label: string;
  categorySlug: string;
  productIndex: number;
  accent: string;
  aura: string;
  headlineTop: string;
  headlineItalic: string;
  headlineBottom: string;
  subtitle: string;
  stickerTop: string;
  stickerBottom: string;
  icon: typeof Snowflake;
}

const NICHES: NicheSlide[] = [
  {
    id: 'winter',
    num: '01',
    label: 'Winter Essentials',
    categorySlug: 'winter-essentials',
    productIndex: 3,
    accent: '#C8F558',
    aura: 'rgba(200, 245, 88, 0.56)',
    headlineTop: 'Stay Warm.',
    headlineItalic: 'Save Big.',
    headlineBottom: 'Karachi Ready.',
    subtitle:
      'Room heaters, rechargeable hot water bags, fleece hoodies, beanies, and riding gloves — fast 1–2 day Cash on Delivery across Karachi.',
    stickerTop: 'Winter Best Sellers',
    stickerBottom: 'COD · Karachi Only',
    icon: Snowflake,
  },
  {
    id: 'home',
    num: '02',
    label: 'Home & Kitchen',
    categorySlug: 'home-kitchen',
    productIndex: 7,
    accent: '#53C66E',
    aura: 'rgba(83, 198, 110, 0.45)',
    headlineTop: 'Smart Home.',
    headlineItalic: 'Daily Ease.',
    headlineBottom: 'Zero Clutter.',
    subtitle:
      'Electric kettles, 2L choppers, 3D wooden wall clocks, and storage organizers chosen for reliable daily use and honest pricing.',
    stickerTop: 'Honest Specs',
    stickerBottom: 'Checked Before Dispatch',
    icon: Utensils,
  },
  {
    id: 'tech',
    num: '03',
    label: 'Electronics',
    categorySlug: 'electronics-gadgets',
    productIndex: 10,
    accent: '#DC8B52',
    aura: 'rgba(220, 139, 82, 0.48)',
    headlineTop: 'Stay Charged.',
    headlineItalic: 'Stay Connected.',
    headlineBottom: 'Every Day.',
    subtitle:
      'Smartwatches, fast-charge power banks for load-shedding, and wireless earbuds — tested before dispatch with 7-day checking warranty.',
    stickerTop: 'Load-Shedding Ready',
    stickerBottom: '7-Day Warranty',
    icon: Watch,
  },
  {
    id: 'fitness',
    num: '04',
    label: 'Fitness & Care',
    categorySlug: 'fitness-care',
    productIndex: 13,
    accent: '#C8F558',
    aura: 'rgba(200, 245, 88, 0.52)',
    headlineTop: 'Move Better.',
    headlineItalic: 'Feel Great.',
    headlineBottom: 'At Home.',
    subtitle:
      'Non-slip yoga mats, soothing neck massagers, and daily skincare essentials — delivered right to your doorstep in Karachi.',
    stickerTop: 'Daily Essentials',
    stickerBottom: 'Fast 1–2 Day COD',
    icon: Dumbbell,
  },
];

const SLIDE_MS = 5500;

export function SupersonicHero() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % NICHES.length);
    }, SLIDE_MS);
    return () => window.clearInterval(t);
  }, [paused, idx]);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -ny * 9, ry: nx * 11 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const slide = NICHES[idx];
  const product = PRODUCTS[slide.productIndex] || PRODUCTS[0];

  return (
    <section
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      className="relative w-full overflow-hidden bg-white pb-16 pt-8 sm:pb-20 sm:pt-12"
      style={{
        background: `radial-gradient(circle at 74% 38%, ${slide.aura} 0%, rgba(255,255,255,0) 56%), radial-gradient(circle at 14% 78%, rgba(200,245,88,0.18) 0%, rgba(255,255,255,0) 48%), #FFFFFF`,
        transition: 'background 500ms ease',
      }}
    >
      {/* Subtle Kinetic Speed Lines */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-45">
        <div
          className="animate-speed-line absolute left-0 top-[22%] h-[2px] w-72 rounded-full"
          style={{ backgroundColor: slide.accent, animationDelay: '0s' }}
        />
        <div
          className="animate-speed-line absolute left-0 top-[58%] h-[1.5px] w-56 rounded-full"
          style={{ backgroundColor: '#0E0E0E', animationDelay: '1.4s' }}
        />
        <div
          className="animate-speed-line absolute left-0 top-[82%] h-[2px] w-64 rounded-full"
          style={{ backgroundColor: slide.accent, animationDelay: '2.6s' }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* TOP NICHE SELECTOR TABS */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {NICHES.map((item, i) => {
              const Icon = item.icon;
              const isActive = i === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`relative overflow-hidden rounded-full border-[1.5px] border-[#0E0E0E] px-4 py-2 text-xs font-bold transition-all duration-200 ${
                    isActive
                      ? 'text-[#0E0E0E] shadow-[0_3px_0_#0E0E0E]'
                      : 'bg-white text-[#0E0E0E]/75 hover:bg-[#F4F5F2]'
                  }`}
                  style={isActive ? { backgroundColor: item.accent } : undefined}
                >
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{item.num}</span>
                    <span className="hidden sm:inline">{item.label}</span>
                  </span>
                  {isActive && !paused && (
                    <span
                      key={`bar-${idx}`}
                      className="animate-niche-progress absolute bottom-0 left-0 h-[3px] w-full bg-[#0E0E0E]/45"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play niche showcase' : 'Pause niche showcase'}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] border-[#0E0E0E] bg-white px-3.5 text-xs font-bold text-[#0E0E0E] shadow-[0_2px_0_#0E0E0E] transition hover:bg-[#C8F558]"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{paused ? 'Play' : 'Pause'}</span>
          </button>
        </div>

        {/* MAIN 2-COLUMN STAGE */}
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* LEFT: Kinetic Niche Typography */}
          <div className="lg:col-span-6" key={`copy-${slide.id}`}>
            <span
              className="animate-hero-slam inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0E0E0E] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#0E0E0E] shadow-[0_2px_0_#0E0E0E]"
              style={{ backgroundColor: slide.accent, animationDelay: '30ms' }}
            >
              <Zap className="h-3 w-3" />
              Niche {slide.num} · {slide.label}
            </span>

            <h1 className="mt-5 font-heading text-[2.95rem] font-extrabold leading-[0.98] tracking-[-0.04em] text-[#0E0E0E] sm:text-6xl xl:text-[4.8rem]">
              <span
                className="animate-hero-slam block"
                style={{ animationDelay: '80ms' }}
              >
                {slide.headlineTop}
              </span>
              <span
                className="font-serif-editorial animate-hero-slam block font-medium text-[#0E0E0E]"
                style={{ animationDelay: '160ms' }}
              >
                {slide.headlineItalic}
              </span>
              <span
                className="animate-hero-slam block"
                style={{ animationDelay: '240ms' }}
              >
                {slide.headlineBottom}
              </span>
            </h1>

            <p
              className="animate-hero-slam mt-5 max-w-lg text-sm leading-relaxed text-[#333333] sm:text-[15.5px]"
              style={{ animationDelay: '320ms' }}
            >
              {slide.subtitle}
            </p>

            {/* CTAs */}
            <div
              className="animate-hero-slam mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '400ms' }}
            >
              <Link
                to={`/shop?category=${slide.categorySlug}`}
                className="btn-primary"
                style={{ backgroundColor: slide.accent }}
              >
                Shop {slide.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppLink(
                  `Salam! I want a real video/photo of your ${slide.label} at ${BRAND.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <MessageCircle className="h-4 w-4" />
                Ask Video on WhatsApp
              </a>
            </div>

            <div
              className="animate-hero-slam mt-8 inline-flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#444444]"
              style={{ animationDelay: '480ms' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 stroke-[2.2] text-[#0E0E0E]" />
                7-Day Checking Warranty
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 stroke-[2.2] text-[#0E0E0E]" />
                Cash on Delivery · Karachi Only
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 stroke-[2.2] text-[#0E0E0E]" />
                220–240V Verified
              </span>
            </div>
          </div>

          {/* RIGHT: 3D Tilt Product Stage + Orbiting Stickers */}
          <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
            <div
              className="relative w-full max-w-[440px] transition-transform duration-200 ease-out"
              style={{
                transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {/* Main Neo-Brutalist Spotlight Card */}
              <Link
                key={`card-${product.id}`}
                to={`/product/${product.slug}`}
                className="animate-hero-pop neo-card group block overflow-hidden p-4"
              >
                <div className="relative overflow-hidden rounded-2xl border-[1.5px] border-[#0E0E0E] bg-[#F4F5F2]">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="h-[310px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[360px]"
                  />
                  <span
                    className="absolute left-3.5 top-3.5 rounded-full border-[1.5px] border-[#0E0E0E] px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#0E0E0E]"
                    style={{ backgroundColor: slide.accent }}
                  >
                    {product.stockStatus === 'in_stock' ? 'In Stock' : 'Pre-Order'}
                  </span>
                  <span className="absolute bottom-3.5 right-3.5 flex h-11 w-11 items-center justify-center rounded-full border-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] text-white transition group-hover:scale-110 group-hover:bg-[#C8F558] group-hover:text-[#0E0E0E]">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-4 flex items-end justify-between gap-3 px-1">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#555555]">
                      {product.categoryName}
                    </p>
                    <h2 className="mt-0.5 font-heading text-lg font-extrabold leading-snug text-[#0E0E0E]">
                      {product.title}
                    </h2>
                  </div>
                  <p className="shrink-0 font-heading text-xl font-extrabold text-[#0E0E0E]">
                    {formatPrice(product.sellingPrice)}
                  </p>
                </div>
              </Link>

              {/* Orbiting Top-Left Spec Sticker */}
              <div
                key={`st1-${slide.id}`}
                className="animate-orbit-a absolute -left-3 -top-5 hidden items-center gap-1.5 rounded-xl border-[1.5px] border-[#0E0E0E] px-3.5 py-2 text-xs font-extrabold text-[#0E0E0E] shadow-[0_4px_0_#0E0E0E] sm:inline-flex"
                style={{ backgroundColor: slide.accent }}
              >
                <Zap className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>{slide.stickerTop}</span>
              </div>

              {/* Orbiting Bottom-Left Spec Sticker */}
              <div
                key={`st2-${slide.id}`}
                className="animate-orbit-b absolute -bottom-4 -left-4 hidden items-center gap-1.5 rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] px-3.5 py-2 text-xs font-bold text-[#C8F558] shadow-[0_4px_0_#C8F558] sm:inline-flex"
              >
                <CheckCircle2 className="h-3.5 w-3.5 stroke-[2.5]" />
                <span>{slide.stickerBottom}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
