import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from 'lucide-react';
import { BRAND, buildWhatsAppLink, formatPrice } from '../config/brand';
import { PRODUCTS } from '../data/catalog';

interface HeroScene {
  id: string;
  num: string;
  chapter: string;
  eyebrow: string;
  lines: string[];
  accentLine: number;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  productIndex: number;
  chipLabel: string;
  trustTitle: string;
  trustSub: string;
  metrics: { label: string; value: string }[];
}

const HERO_SCENES: HeroScene[] = [
  {
    id: 'craft',
    num: '01',
    chapter: 'The Craft',
    eyebrow: 'Pakistan Home & Kitchen Store',
    lines: ['Design.', 'Warmth.', 'Better Living.'],
    accentLine: 2,
    subtitle:
      'Curated small electric appliances chosen for calm modern kitchens, individually inspected before dispatch, and delivered across Pakistan.',
    ctaText: 'Explore Collection',
    ctaLink: '/shop',
    image:
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1800&q=85',
    productIndex: 0,
    chipLabel: '1500W · 1.8L · Auto Shut-Off',
    trustTitle: 'Checked Before Dispatch',
    trustSub: '7-day replacement warranty',
    metrics: [
      { label: 'Delivery', value: '3–5 Days' },
      { label: 'Payment', value: 'Cash on Delivery' },
      { label: 'Voltage', value: '220–240V PK' },
    ],
  },
  {
    id: 'power',
    num: '02',
    chapter: 'Honest Specs',
    eyebrow: 'Engineered For Daily Use',
    lines: ['Real Power.', 'Clean Build.', 'Zero Hype.'],
    accentLine: 1,
    subtitle:
      'Every kettle, chopper, blender, and steam iron lists verified wattage, real capacity, and genuine pricing — no fake discounts or inflated claims.',
    ctaText: 'Shop Choppers',
    ctaLink: '/shop?category=blenders-choppers',
    image:
      'https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=1800&q=85',
    productIndex: 2,
    chipLabel: '500W · 2.0L · 4 S-Blades',
    trustTitle: 'Real Wattage Verified',
    trustSub: 'No inflated ratings',
    metrics: [
      { label: 'Warranty', value: '7-Day Check' },
      { label: 'Support', value: 'Direct WhatsApp' },
      { label: 'Pricing', value: 'Honest PKR' },
    ],
  },
  {
    id: 'delivery',
    num: '03',
    chapter: 'Doorstep COD',
    eyebrow: 'Nationwide Delivery',
    lines: ['Order Fast.', 'Check First.', 'Pay At Home.'],
    accentLine: 2,
    subtitle:
      'No account needed. Confirm your Cash on Delivery order in seconds, track your parcel live online, and reach us directly on WhatsApp anytime.',
    ctaText: 'Track an Order',
    ctaLink: '/track',
    image:
      'https://images.unsplash.com/photo-1594213114663-d94db9b17125?auto=format&fit=crop&w=1800&q=85',
    productIndex: 4,
    chipLabel: '750W · 2-Slice · Non-Stick',
    trustTitle: 'Free Delivery Option',
    trustSub: `Orders above Rs. ${BRAND.freeDeliveryThreshold.toLocaleString('en-PK')}`,
    metrics: [
      { label: 'Checkout', value: 'Guest / No Signup' },
      { label: 'Tracking', value: 'Order + Mobile' },
      { label: 'Coverage', value: 'All Pakistan' },
    ],
  },
];

const SCENE_DURATION_MS = 7000;

export function CinematicHero() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, tx: 0, ty: 0 });

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % HERO_SCENES.length);
    }, SCENE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [paused, sceneIdx]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -ny * 7,
      ry: nx * 9,
      tx: nx * 18,
      ty: ny * 12,
    });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0, tx: 0, ty: 0 });

  const scene = HERO_SCENES[sceneIdx];
  const spotlightProduct = PRODUCTS[scene.productIndex] || PRODUCTS[0];

  const goPrev = () =>
    setSceneIdx((i) => (i - 1 + HERO_SCENES.length) % HERO_SCENES.length);
  const goNext = () => setSceneIdx((i) => (i + 1) % HERO_SCENES.length);

  return (
    <div className="mx-auto max-w-[1380px] px-4 pb-6 pt-2 sm:px-8 lg:px-12">
      <section
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="hero-perspective relative w-full overflow-hidden rounded-[2rem] border border-[#2C241E] bg-[#14110F] text-[#F5F2ED] shadow-[0_28px_70px_-24px_rgba(20,17,15,0.62)]"
        aria-label="Featured store showcase"
      >
        {/* Background Layer: Crossfading Ken Burns Cinema Frames */}
        <div className="absolute inset-0">
          {HERO_SCENES.map((item, idx) => (
            <div
              key={item.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                idx === sceneIdx ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                key={`${item.id}-${idx === sceneIdx ? 'on' : 'off'}`}
                src={item.image}
                alt=""
                aria-hidden="true"
                className={`h-full w-full object-cover ${
                  idx === sceneIdx && !paused ? 'animate-ken-burns' : 'scale-105'
                }`}
                style={{ filter: 'saturate(0.82) contrast(1.08) brightness(0.76)' }}
              />
            </div>
          ))}

          {/* Multi-layer Obsidian Vignette + Editorial Color Grade */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#14110F]/96 via-[#14110F]/76 to-[#14110F]/38" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14110F]/95 via-transparent to-[#14110F]/45" />
          <div className="cinema-grain absolute inset-0 opacity-35" />

          {/* Diagonal Warm Champagne Light Sweep */}
          <div
            className="animate-light-sweep pointer-events-none absolute -top-24 left-0 h-[150%] w-48 bg-gradient-to-r from-transparent via-[#E0B482]/25 to-transparent blur-2xl"
          />

          {/* Interactive Warm Ambient Halo */}
          <div
            className="pointer-events-none absolute -bottom-28 -left-24 h-[420px] w-[420px] rounded-full bg-[#A85D32]/32 blur-[90px] transition-transform duration-500 ease-out"
            style={{
              transform: `translate3d(${tilt.tx * 1.4}px, ${tilt.ty * 1.2}px, 0)`,
            }}
          />
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-[340px] w-[340px] rounded-full bg-[#E0B482]/16 blur-[80px] transition-transform duration-500 ease-out"
            style={{
              transform: `translate3d(${-tilt.tx}px, ${-tilt.ty}px, 0)`,
            }}
          />
        </div>

        {/* Main Hero Stage */}
        <div className="relative z-10 grid min-h-[560px] items-center gap-10 px-6 pb-28 pt-10 sm:min-h-[620px] sm:px-10 sm:pt-12 lg:min-h-[670px] lg:grid-cols-12 lg:gap-8 lg:px-14 lg:pb-32">
          {/* LEFT: Editorial Story & Metrics */}
          <div className="lg:col-span-6" key={`left-${scene.id}`}>
            {/* Scene pill badge */}
            <div
              className="animate-cinema-fade inline-flex items-center gap-2.5 rounded-full border border-[#E0B482]/30 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E0B482] backdrop-blur-md"
              style={{ animationDelay: '40ms' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E0B482] animate-pulse" />
              Scene {scene.num} / 03 &nbsp;·&nbsp; {scene.eyebrow}
            </div>

            {/* Masked Huge Uppercase Headline */}
            <h1 className="font-editorial mt-5 text-[3rem] font-bold leading-[0.9] tracking-[0.01em] text-white sm:text-[4.1rem] xl:text-[5.15rem]">
              {scene.lines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <span
                    className={`animate-mask-reveal block ${
                      i === scene.accentLine
                        ? 'text-champagne-gradient'
                        : 'text-[#F5F2ED]'
                    }`}
                    style={{ animationDelay: `${120 + i * 110}ms` }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            {/* Animated drawing hairline */}
            <div
              className="animate-line-draw mt-6 h-[1.5px] w-28 rounded-full bg-gradient-to-r from-[#E0B482] to-transparent"
              style={{ animationDelay: '420ms' }}
            />

            {/* Subtitle */}
            <p
              className="animate-cinema-fade mt-5 max-w-lg text-sm leading-relaxed text-[#DDD3C7] sm:text-[15.5px]"
              style={{ animationDelay: '480ms' }}
            >
              {scene.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              className="animate-cinema-fade mt-8 flex flex-wrap items-center gap-3.5"
              style={{ animationDelay: '580ms' }}
            >
              <Link to={scene.ctaLink} className="btn-primary group">
                <span>{scene.ctaText}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={buildWhatsAppLink(
                  `Salam! I would like to ask about appliances at ${BRAND.name}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                <MessageCircle className="h-4 w-4 text-[#E0B482]" />
                Order on WhatsApp
              </a>
            </div>

            {/* Real Store Spec Bar */}
            <div
              className="animate-cinema-fade mt-9 grid max-w-lg grid-cols-3 gap-4 border-t border-white/12 pt-5"
              style={{ animationDelay: '690ms' }}
            >
              {scene.metrics.map((m) => (
                <div key={m.label}>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/45">
                    {m.label}
                  </p>
                  <p className="mt-1 font-heading text-xs font-semibold text-[#F5F2ED] sm:text-[13px]">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: 3D Tilt Layered Glass Stage */}
          <div className="hidden lg:col-span-6 lg:flex lg:items-center lg:justify-end lg:gap-4">
            <div
              className="relative transition-transform duration-300 ease-out"
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Primary Frosted Glass Product Showcase */}
              <div className="glass-nav-dark relative w-[355px] overflow-hidden rounded-[2rem] p-4 xl:w-[390px]">
                <Link
                  to={`/product/${spotlightProduct.slug}`}
                  className="group block"
                >
                  <div className="relative overflow-hidden rounded-[1.4rem] bg-[#241C16]">
                    <img
                      key={spotlightProduct.id}
                      src={spotlightProduct.images[0]}
                      alt={spotlightProduct.title}
                      className="h-[290px] w-full object-cover transition duration-700 group-hover:scale-105 xl:h-[320px]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14110F]/60 via-transparent to-transparent" />

                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#14110F]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E0B482] backdrop-blur-md">
                      <Sparkles className="h-3 w-3" />
                      Spotlight
                    </span>

                    <span className="absolute bottom-3.5 right-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#14110F] shadow-lg transition group-hover:scale-105 group-hover:bg-[#E0B482]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="mt-4 px-1">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E0B482]">
                      {spotlightProduct.categoryName}
                    </p>
                    <div className="mt-1 flex items-end justify-between gap-3">
                      <h2 className="font-heading text-lg font-semibold leading-snug text-white">
                        {spotlightProduct.title}
                      </h2>
                      <p className="shrink-0 font-heading text-lg font-bold text-[#F3D2A8]">
                        {formatPrice(spotlightProduct.sellingPrice)}
                      </p>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Overlapping Floating Spec Pill (top-left depth layer) */}
              <div
                key={`chip-${scene.id}`}
                className="animate-cinema-fade glass-nav-dark absolute -left-16 top-10 flex items-center gap-2.5 rounded-2xl px-4 py-2.5 shadow-2xl"
                style={{ transform: 'translateZ(40px)', animationDelay: '220ms' }}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#A85D32]/30 text-[#E0B482]">
                  <Zap className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white/55">
                    Key Spec
                  </p>
                  <p className="text-xs font-semibold text-white whitespace-nowrap">
                    {scene.chipLabel}
                  </p>
                </div>
              </div>

              {/* Overlapping Floating Trust Badge (bottom-left depth layer) */}
              <div
                key={`trust-${scene.id}`}
                className="animate-cinema-fade glass-nav-dark absolute -bottom-5 -left-12 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl"
                style={{ transform: 'translateZ(50px)', animationDelay: '340ms' }}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E0B482] text-[#14110F]">
                  {sceneIdx === 2 ? (
                    <Truck className="h-4 w-4" />
                  ) : (
                    <ShieldCheck className="h-4 w-4" />
                  )}
                </span>
                <div>
                  <p className="font-heading text-xs font-bold text-white">
                    {scene.trustTitle}
                  </p>
                  <p className="text-[11px] text-[#CFC4B8]">{scene.trustSub}</p>
                </div>
              </div>
            </div>

            {/* Vertical Filmstrip Scene Selector */}
            <div className="flex flex-col gap-2.5 pl-2">
              {HERO_SCENES.map((item, idx) => {
                const isActive = idx === sceneIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSceneIdx(idx)}
                    aria-label={`Switch to ${item.chapter}`}
                    className={`group relative overflow-hidden rounded-xl border transition-all duration-300 ${
                      isActive
                        ? 'h-20 w-14 border-[#E0B482] shadow-lg'
                        : 'h-14 w-14 border-white/15 opacity-55 hover:opacity-95'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.chapter}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-1 left-1 rounded bg-[#14110F]/80 px-1 text-[9px] font-bold text-[#E0B482]">
                      {item.num}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Glass Cinema Timeline Dock */}
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/12 bg-[#14110F]/65 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 sm:px-10 lg:px-14">
            {/* Chapter Progress Tracks */}
            <div className="flex flex-1 items-center gap-4 sm:gap-7">
              {HERO_SCENES.map((item, idx) => {
                const isActive = idx === sceneIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSceneIdx(idx)}
                    className="group flex flex-1 flex-col gap-2 text-left sm:max-w-[200px]"
                    aria-label={`Show scene ${item.num} ${item.chapter}`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-heading text-[11px] font-bold ${
                          isActive ? 'text-[#E0B482]' : 'text-white/40'
                        }`}
                      >
                        {item.num}
                      </span>
                      <span
                        className={`truncate text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
                          isActive
                            ? 'text-white'
                            : 'text-white/50 group-hover:text-white/85'
                        }`}
                      >
                        {item.chapter}
                      </span>
                    </div>
                    <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-white/15">
                      {isActive && (
                        <div
                          key={`${sceneIdx}-${paused ? 'p' : 'r'}`}
                          className={`h-full w-full rounded-full bg-gradient-to-r from-[#A85D32] to-[#E0B482] ${
                            paused ? '' : 'animate-timeline'
                          }`}
                          style={{ animationDuration: `${SCENE_DURATION_MS}ms` }}
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play hero slideshow' : 'Pause hero slideshow'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-[#E0B482] hover:bg-white/10 hover:text-[#E0B482]"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous scene"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-[#E0B482] hover:bg-white/10 hover:text-[#E0B482]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next scene"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/85 transition hover:border-[#E0B482] hover:bg-white/10 hover:text-[#E0B482]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
