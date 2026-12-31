import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Baby,
  BadgeCheck,
  Banknote,
  ChevronDown,
  Dumbbell,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Snowflake,
  Truck,
  Utensils,
  Video,
  Watch,
  Zap,
} from 'lucide-react';
import { BRAND, buildWhatsAppLink } from '../config/brand';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { SupersonicHero } from '../components/SupersonicHero';
import { VideoShowcaseSection } from '../components/VideoShowcaseSection';
import { ReviewsSection } from '../components/ReviewsSection';

const FAQS = [
  {
    q: 'Do you deliver outside Karachi?',
    a: `Currently we deliver only within Karachi on Cash on Delivery (no account or advance payment required). Delivery is free on orders above Rs. ${BRAND.freeDeliveryThreshold.toLocaleString('en-PK')}.`,
  },
  {
    q: 'How long does delivery take in Karachi?',
    a: 'Most Karachi areas receive orders within 1–2 working days after confirmation.',
  },
  {
    q: 'What warranty do your appliances include?',
    a: 'Most small appliances come with a 7-day checking & replacement warranty against manufacturing defects. Exact warranty duration is listed on every product page.',
  },
  {
    q: 'Are wattage and capacity specifications verified?',
    a: 'Yes. We list honest wattage, capacity, and 220–240V / 50Hz Pakistan socket compatibility — no fake discounts, fake reviews, or inflated specs.',
  },
  {
    q: 'Can I see a real video before ordering?',
    a: 'Of course! Tap the WhatsApp button anytime and ask for a quick photo or short demo clip before placing your order.',
  },
  {
    q: 'How do I track my order after checkout?',
    a: 'Open the Track Order page and enter your order number together with the mobile number you used at checkout.',
  },
];

const TICKER_WORDS = [
  { text: 'fast', color: 'text-white' },
  { text: 'verified', color: 'text-[#53C66E]' },
  { text: 'reliable', color: 'text-white' },
  { text: 'karachi cod', color: 'text-[#DC8B52]' },
  { text: 'cod ready', color: 'text-white' },
  { text: 'warranty', color: 'text-[#C8F558]' },
];

export function HomePage() {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      {/* 1. SUPERSONIC NICHE-TARGETED HERO */}
      <SupersonicHero />

      {/* 2. SIGNATURE 3-CARD COLOR TRIO (Acid Lime / Elevated Emerald / Warm Peach) */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="text-center">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0E0E0E] sm:text-3xl">
            Everyday Essentials, Your Way
          </h2>
          <p className="mx-auto mt-2 max-w-md text-xs text-[#555555] sm:text-sm">
            Real specs, fast dispatch, and straightforward warranty coverage for Pakistani homes.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-6 md:grid-cols-3">
          {/* Card 1: Acid Lime */}
          <div className="neo-card flex min-h-[340px] flex-col justify-between overflow-hidden !bg-[#C8F558] p-6">
            <div>
              <p className="font-serif-editorial text-lg font-medium text-[#0E0E0E]">
                Cash on Delivery
              </p>
              <h3 className="mt-1 font-heading text-3xl font-extrabold leading-[1.05] text-[#0E0E0E]">
                order fast,
                <br />
                pay at home
              </h3>
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <div className="rounded-xl border-[1.5px] border-[#0E0E0E] bg-white px-4 py-3 text-xs font-semibold shadow-[0_3px_0_#0E0E0E]">
                1–2 days in Karachi
                <br />
                <span className="font-normal text-[#555555]">No account needed</span>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-[1.5px] border-[#0E0E0E] bg-white shadow-[0_3px_0_#0E0E0E]">
                <Truck className="h-6 w-6 stroke-[2.2] text-[#0E0E0E]" />
              </span>
            </div>
          </div>

          {/* Card 2: Elevated Emerald Green */}
          <div className="neo-card flex min-h-[385px] flex-col justify-between overflow-hidden !bg-[#53C66E] p-6 md:-my-4">
            <div>
              <p className="font-serif-editorial text-lg font-medium text-[#0E0E0E]">
                Verified Specs
              </p>
              <h3 className="mt-1 font-heading text-3xl font-extrabold leading-[1.05] text-[#0E0E0E]">
                real wattage
                <br />
                in one glance
              </h3>
            </div>
            <div className="mt-6 space-y-2.5">
              <div className="rounded-xl border-[1.5px] border-[#0E0E0E] bg-white p-3.5 text-xs shadow-[0_3px_0_#0E0E0E]">
                <p className="font-bold text-[#0E0E0E]">1500W · 1.8L Steel Kettle</p>
                <p className="mt-0.5 text-[#555555]">220–240V / 50Hz Pakistan socket ready</p>
              </div>
              <div className="flex justify-between rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] px-3.5 py-2.5 text-xs font-semibold text-[#C8F558]">
                <span>Checked Before Dispatch</span>
                <Zap className="h-4 w-4" />
              </div>
            </div>
          </div>

          {/* Card 3: Warm Peach */}
          <div className="neo-card flex min-h-[340px] flex-col justify-between overflow-hidden !bg-[#DC8B52] p-6">
            <div>
              <p className="font-serif-editorial text-lg font-medium text-[#0E0E0E]">
                Buyer Protection
              </p>
              <h3 className="mt-1 font-heading text-3xl font-extrabold leading-[1.05] text-[#0E0E0E]">
                7-day checking
                <br />
                warranty
              </h3>
            </div>
            <div className="mt-6 flex items-end justify-between gap-4">
              <div className="rounded-xl border-[1.5px] border-[#0E0E0E] bg-white px-4 py-3 text-xs font-semibold shadow-[0_3px_0_#0E0E0E]">
                Real human support
                <br />
                <span className="font-normal text-[#555555]">Direct on WhatsApp</span>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-[1.5px] border-[#0E0E0E] bg-white shadow-[0_3px_0_#0E0E0E]">
                <ShieldCheck className="h-6 w-6 stroke-[2.2] text-[#0E0E0E]" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORIES */}
      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#0E0E0E] sm:text-4xl">
            Shop by Category
          </h2>
          <Link to="/shop" className="text-xs font-bold underline decoration-[#C8F558] decoration-[3px] underline-offset-4 sm:text-sm">
            View All →
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {CATEGORIES.map((cat) => {
            const CatIcon =
              cat.slug === 'winter-essentials'
                ? Snowflake
                : cat.slug === 'home-kitchen'
                  ? Utensils
                  : cat.slug === 'electronics-gadgets'
                    ? Watch
                    : cat.slug === 'fitness-care'
                      ? Dumbbell
                      : cat.slug === 'kids-baby'
                        ? Baby
                        : ShoppingBag;
            return (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="neo-card group overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden border-b-[1.5px] border-[#0E0E0E] bg-[#F4F5F2]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-1.5 px-3 py-3 transition group-hover:bg-[#C8F558]">
                  <span className="inline-flex min-w-0 items-center gap-1.5 font-heading text-xs font-bold text-[#0E0E0E]">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#0E0E0E] bg-white">
                      <CatIcon className="h-3 w-3 stroke-[2.2]" />
                    </span>
                    <span className="truncate">{cat.name}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 transition group-hover:translate-x-0.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. POPULAR APPLIANCES */}
      <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-heading text-3xl font-extrabold tracking-tight text-[#0E0E0E] sm:text-4xl">
            Featured Appliances
          </h2>
          <Link to="/shop" className="btn-secondary py-2 text-xs">
            See All Products
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {PRODUCTS.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4B. BUILT FOR PAKISTANI HOMES — REAL TRUST & BUYING GUIDE */}
      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="neo-card overflow-hidden !bg-[#0E0E0E] p-7 text-white sm:p-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full bg-[#C8F558] px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#0E0E0E]">
                Karachi Only · COD
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Built for Karachi homes &amp; daily use.
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-white/75 sm:text-sm">
                Every appliance we stock is selected for standard 220–240V / 50Hz sockets, inspected for finish and heating/motor safety before packing, and shipped with honest PKR pricing.
              </p>
              <Link to="/about" className="btn-primary mt-6">
                Read Our Standards
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#C8F558]/15 text-[#C8F558]">
                  <BadgeCheck className="h-5 w-5" />
                </span>
                <p className="font-heading text-lg font-extrabold text-[#C8F558]">
                  220–240V / 50Hz
                </p>
                <p className="mt-1 text-xs font-bold text-white">Local Power Tested</p>
                <p className="mt-1 text-xs text-white/70">
                  Every product page lists exact wattage and capacity so you know what fits your kitchen load.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#53C66E]/15 text-[#53C66E]">
                  <PackageCheck className="h-5 w-5" />
                </span>
                <p className="font-heading text-lg font-extrabold text-[#53C66E]">
                  Pre-Dispatch Check
                </p>
                <p className="mt-1 text-xs font-bold text-white">Inspected Before Packing</p>
                <p className="mt-1 text-xs text-white/70">
                  We test power, switches, and box contents before handing your parcel to the courier.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#DC8B52]/15 text-[#DC8B52]">
                  <Banknote className="h-5 w-5" />
                </span>
                <p className="font-heading text-lg font-extrabold text-[#DC8B52]">
                  Zero Hidden Fees
                </p>
                <p className="mt-1 text-xs font-bold text-white">Transparent PKR Totals</p>
                <p className="mt-1 text-xs text-white/70">
                  Delivery charges are shown upfront on every product card and verified on checkout.
                </p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white">
                  <Video className="h-5 w-5" />
                </span>
                <p className="font-heading text-lg font-extrabold text-white">
                  Direct WhatsApp
                </p>
                <p className="mt-1 text-xs font-bold text-white">Real Video Previews</p>
                <p className="mt-1 text-xs text-white/70">
                  Ask for a quick photo or short clip before ordering so you buy with confidence.
                </p>
              </div>
            </div>
          </div>

          {/* Cities Served Strip */}
          <div className="mt-8 border-t border-white/15 pt-6">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#C8F558]">
              Cash on Delivery Across Karachi Areas
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                'DHA',
                'Clifton',
                'Gulshan-e-Iqbal',
                'Gulistan-e-Jauhar',
                'PECHS',
                'Bahadurabad',
                'North Nazimabad',
                'Nazimabad',
                'Federal B Area',
                'Saddar',
                'Malir',
                'Korangi',
              ].map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/90"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4D. VIDEO DEMO SHOWCASE */}
      <VideoShowcaseSection />

      {/* 4E. REAL CUSTOMER REVIEWS (Zero Fake Testimonials) */}
      <ReviewsSection />

      {/* 5. FREQUENTLY ASKED QUESTIONS (Signature Acid Lime Accordion Box) */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-heading text-4xl font-extrabold leading-[1.02] text-[#0E0E0E] sm:text-5xl">
              Frequently
              <br />
              Asked
              <br />
              Questions
            </h2>
            <p className="mt-5 text-sm text-[#444444]">
              Can&apos;t find what you are looking for?
              <br />
              <strong className="text-[#0E0E0E]">We would love to chat with you.</strong>
            </p>
            <a
              href={buildWhatsAppLink(
                `Salam! I have a question about ${BRAND.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-6"
            >
              <MessageCircle className="h-4 w-4" />
              Chat Now →
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border-[1.5px] border-[#0E0E0E] bg-[#C8F558] shadow-[0_5px_0_#0E0E0E]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={idx !== 0 ? 'border-t-[1.5px] border-[#0E0E0E]/25' : ''}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm font-bold text-[#0E0E0E] transition hover:bg-[#B8EB42] sm:px-6"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-xs leading-relaxed text-[#0E0E0E]/85 sm:px-6 sm:text-[13px]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. BLACK KINETIC MARQUEE TICKER */}
      <div className="w-full overflow-hidden border-y-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] py-4">
        <div className="animate-marquee items-center gap-8">
          {[...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS, ...TICKER_WORDS].map(
            (w, idx) => (
              <span
                key={`${w.text}-${idx}`}
                className="inline-flex items-center gap-6 px-3 font-heading text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                <span className={w.color}>{w.text}</span>
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#C8F558] text-[9px] text-[#C8F558]">
                  •
                </span>
              </span>
            )
          )}
        </div>
      </div>

      {/* 7. TWO-COLUMN FEATURE CARDS */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="neo-card flex flex-col justify-between !bg-[#C8F558] p-7 sm:p-9">
            <div>
              <h3 className="font-heading text-2xl font-extrabold text-[#0E0E0E] sm:text-3xl">
                Quick Guest Checkout
              </h3>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#0E0E0E]/85 sm:text-sm">
                No signup, no passwords. Just enter your name, mobile number, city, and delivery address to confirm your Cash on Delivery order in seconds.
              </p>
            </div>
            <div className="mt-7 flex items-center justify-between rounded-2xl border-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] px-5 py-4 text-white">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-[#C8F558]">
                  Payment Method
                </p>
                <p className="font-heading text-base font-bold">Cash on Delivery</p>
              </div>
              <Link
                to="/shop"
                className="rounded-full bg-[#C8F558] px-4 py-1.5 text-xs font-bold text-[#0E0E0E]"
              >
                Order →
              </Link>
            </div>
          </div>

          <div className="neo-card relative flex flex-col justify-between overflow-hidden p-7 sm:p-9">
            <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#C8F558]/40 blur-2xl" />
            <div className="relative z-10">
              <h3 className="font-heading text-2xl font-extrabold text-[#0E0E0E] sm:text-3xl">
                Video Demos on WhatsApp
              </h3>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#555555] sm:text-sm">
                Unsure about size, wattage, or blade finish? Ask us on WhatsApp for real warehouse photos and short videos before you buy.
              </p>
            </div>
            <div className="relative z-10 mt-7 flex flex-wrap gap-2">
              {['Kettle', 'Chopper', 'Blender', 'Sandwich Maker', 'Steam Iron'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border-[1.5px] border-[#0E0E0E] bg-[#F4F5F2] px-3.5 py-1.5 text-xs font-bold text-[#0E0E0E]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. BOTTOM LIME-AURA CTA ("time is now") */}
      <section className="lime-aura-bottom w-full py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <h2 className="font-heading text-5xl font-extrabold tracking-tight text-[#0E0E0E] sm:text-7xl">
              <span className="mr-3 text-xl font-bold sm:text-2xl">time is</span>
              now
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="font-serif-editorial text-xl leading-relaxed text-[#1A1A1A] sm:text-2xl">
              Upgrade your everyday kitchen with honest, durable small electric appliances — delivered across Karachi with Cash on Delivery and a 7-day checking warranty.
            </p>
            <Link to="/shop" className="btn-primary mt-6">
              Shop Collection
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
