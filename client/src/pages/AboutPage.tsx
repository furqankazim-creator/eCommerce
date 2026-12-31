import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Headphones,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
  Zap,
} from 'lucide-react';
import { BRAND, buildWhatsAppLink } from '../config/brand';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Inspection',
    desc: 'Every appliance is physically checked and powered on before dispatch so surprises never reach your doorstep.',
    color: 'bg-[#C8F558]',
  },
  {
    num: '02',
    title: 'Transparency',
    desc: 'Real wattage, honest capacity, and clear PKR delivery fees. No fake reviews, inflated discounts, or countdown gimmicks.',
    color: 'bg-white',
  },
  {
    num: '03',
    title: 'Durability',
    desc: 'Practical everyday essentials built for regular Pakistani home use and 220–240V / 50Hz socket compatibility.',
    color: 'bg-[#53C66E]',
  },
  {
    num: '04',
    title: 'Direct Support',
    desc: 'Real people reply on WhatsApp for product videos, sizing questions, tracking updates, and warranty claims.',
    color: 'bg-[#DC8B52]',
  },
];

const STANDARDS = [
  {
    code: 'STD 01',
    title: 'Pre-Dispatch Testing',
    detail: 'Power check, heating element check, and visual finish inspection prior to sealing every parcel.',
    tag: 'Quality Control',
    icon: PackageCheck,
  },
  {
    code: 'STD 02',
    title: 'Verified Electrical Specs',
    detail: 'True wattage, tank/bowl capacity, and 220–240V compatibility listed on every product page.',
    tag: 'Honest Specs',
    icon: Zap,
  },
  {
    code: 'STD 03',
    title: 'Protective Packaging',
    detail: 'Cushioned wrapping to protect glass kettles, blades, and soleplates during nationwide transit.',
    tag: 'Safe Dispatch',
    icon: ShieldCheck,
  },
  {
    code: 'STD 04',
    title: 'Cash on Delivery Nationwide',
    detail: 'No advance payment or account required. Confirm quickly and pay when the parcel arrives.',
    tag: 'COD Pakistan',
    icon: Truck,
  },
  {
    code: 'STD 05',
    title: '7-Day Checking Warranty',
    detail: 'Replacement support for manufacturing defects reported within 7 days of receiving your order.',
    tag: 'Buyer Protection',
    icon: CheckCircle2,
  },
  {
    code: 'STD 06',
    title: 'WhatsApp Video Assistance',
    detail: 'Ask for quick photos or live demo clips on WhatsApp before you decide to place your order.',
    tag: 'Human Support',
    icon: Headphones,
  },
];

const PROCESS = [
  {
    step: '01',
    label: 'Direct Sourcing',
    desc: 'Choosing practical small electric home and kitchen appliances that deliver real daily value.',
  },
  {
    step: '02',
    label: 'Quality Verification',
    desc: 'Checking voltage compatibility, build quality, and heating/motor performance before listing.',
  },
  {
    step: '03',
    label: 'Fast Nationwide COD',
    desc: 'Dispatching through trusted Pakistani couriers with live online order tracking.',
  },
  {
    step: '04',
    label: 'Growing Carefully',
    desc: 'Adding more home appliance categories over time while keeping every page clean and honest.',
  },
];

export function AboutPage() {
  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      {/* 1. LIME-AURA HERO */}
      <section className="lime-aura-hero w-full pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider">
                Our Story · Pakistan
              </span>
              <h1 className="mt-4 font-heading text-[3.2rem] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0E0E0E] sm:text-7xl lg:text-[5.5rem]">
                About Us
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="font-serif-editorial text-lg leading-relaxed text-[#222222] sm:text-xl">
                Honest specifications, pre-dispatch testing, and Cash on Delivery across Pakistan — zero fake reviews or inflated discounts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="neo-card overflow-hidden lg:col-span-7">
            <img
              src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=85"
              alt="Clean modern kitchen interior"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <div className="space-y-5 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#555555]">
              [ 01 · Who We Are ]
            </p>
            <h2 className="font-heading text-3xl font-extrabold leading-tight text-[#0E0E0E] sm:text-4xl">
              Simple, reliable appliances for everyday Pakistani kitchens.
            </h2>
            <p className="text-sm leading-relaxed text-[#444444]">
              Buying small electric appliances online in Pakistan can feel uncertain — inflated wattage claims, edited photos, and hard-to-reach sellers make simple purchases stressful.
            </p>
            <p className="text-sm leading-relaxed text-[#444444]">
              We built <strong>{BRAND.name}</strong> to do the opposite: real specs, warehouse photos and demo clips on WhatsApp, inspection before dispatch, and a clear 7-day checking warranty.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/shop" className="btn-primary">
                Browse Appliances
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-secondary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ASYMMETRIC PROMISE GRID */}
      <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:items-end lg:gap-5">
          <div className="neo-card !bg-[#C8F558] p-6 lg:min-h-[210px]">
            <p className="font-heading text-3xl font-extrabold sm:text-4xl">220–240V</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider">PK Socket Ready</p>
            <p className="mt-1 text-xs text-[#0E0E0E]/80">Tested for standard 50Hz home power.</p>
          </div>
          <div className="neo-card p-6 lg:min-h-[250px]">
            <p className="font-heading text-3xl font-extrabold sm:text-4xl">7 Days</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider">Checking Warranty</p>
            <p className="mt-1 text-xs text-[#555555]">Replacement cover on manufacturing defects.</p>
          </div>
          <div className="neo-card !bg-[#DC8B52] p-6 lg:min-h-[185px]">
            <p className="font-heading text-3xl font-extrabold sm:text-4xl">1–2 Days</p>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider">Karachi COD</p>
            <p className="mt-1 text-xs text-[#0E0E0E]/80">Delivery currently within Karachi only.</p>
          </div>
          <div className="neo-card !bg-[#0E0E0E] p-6 text-white lg:min-h-[290px] flex flex-col justify-between">
            <ShieldCheck className="h-7 w-7 text-[#C8F558]" />
            <div className="mt-8">
              <p className="font-heading text-5xl font-extrabold text-[#C8F558]">100%</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wider text-white">
                Honest Specs & Pricing
              </p>
              <p className="mt-1 text-xs text-white/75">
                Zero fake reviews, fake discounts, or fake stock counters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR PRINCIPLES */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#555555]">
            [ 02 · Our Principles ]
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold leading-tight sm:text-4xl">
            Built to solve real daily kitchen needs.
          </h2>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item) => (
            <div key={item.num} className={`neo-card p-6 ${item.color}`}>
              <p className="font-heading text-xs font-extrabold tracking-widest text-[#0E0E0E]/70">
                {item.num}
              </p>
              <h3 className="mt-2 font-heading text-xl font-extrabold text-[#0E0E0E]">
                {item.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-[#0E0E0E]/85">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. STANDARDS INTERACTIVE STRIPED ROWS */}
      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#555555]">
          [ 03 · Standards ]
        </p>
        <h2 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
          How Every Order Is Handled
        </h2>

        <div className="mt-8 overflow-hidden rounded-2xl border-[1.5px] border-[#0E0E0E] bg-white shadow-[0_5px_0_#0E0E0E]">
          {STANDARDS.map(({ code, title, detail, tag, icon: Icon }, idx) => (
            <div
              key={code}
              className={`group grid items-center gap-4 px-5 py-5 transition hover:bg-[#0E0E0E] hover:text-white sm:grid-cols-12 sm:px-6 ${
                idx !== 0 ? 'border-t-[1.5px] border-[#0E0E0E]/15' : ''
              }`}
            >
              <div className="flex items-center gap-3 sm:col-span-2">
                <span className="font-heading text-xs font-bold text-[#0E0E0E] group-hover:text-[#C8F558]">
                  {code}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#0E0E0E] bg-[#C8F558] text-[#0E0E0E]">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <div className="sm:col-span-4">
                <h3 className="font-heading text-base font-extrabold group-hover:text-white">
                  {title}
                </h3>
              </div>
              <div className="sm:col-span-4">
                <p className="text-xs leading-relaxed text-[#555555] group-hover:text-white/80">
                  {detail}
                </p>
              </div>
              <div className="flex items-center justify-between sm:col-span-2 sm:justify-end">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#555555] group-hover:text-[#C8F558]">
                  {tag}
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-0 transition group-hover:opacity-100 group-hover:text-[#C8F558]" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. OUR PROCESS */}
      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#555555]">
          [ 04 · Process ]
        </p>
        <h2 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
          From our shelf to your kitchen counter
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((item) => (
            <div key={item.step} className="neo-card p-6">
              <p className="font-heading text-4xl font-extrabold text-[#0E0E0E]/20">
                {item.step}
              </p>
              <span className="mt-2 inline-flex rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-3 py-1 text-[11px] font-bold uppercase tracking-wide">
                {item.label}
              </span>
              <p className="mt-3 text-xs leading-relaxed text-[#444444]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6B. CITIES & WHY BUYERS TRUST US */}
      <section className="mx-auto max-w-[1280px] px-5 pb-12 sm:px-8 lg:px-12">
        <div className="neo-card !bg-[#C8F558] p-7 sm:p-9">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0E0E0E]/75">
                [ Karachi Coverage ]
              </p>
              <h2 className="mt-2 font-heading text-2xl font-extrabold sm:text-3xl">
                Delivering across Karachi with Cash on Delivery.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#0E0E0E]/85 sm:text-sm">
                Currently serving Karachi only for fast 1–2 day delivery and easy warranty checks.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-7">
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
                'Scheme 33',
              ].map((city) => (
                <span
                  key={city}
                  className="rounded-full border-[1.5px] border-[#0E0E0E] bg-white px-3.5 py-1.5 text-xs font-bold text-[#0E0E0E]"
                >
                  {city}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. BOTTOM LIME-AURA CTA */}
      <section className="lime-aura-bottom w-full py-20 sm:py-24">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center lg:px-12">
          <div>
            <h2 className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
              Questions before ordering?
            </h2>
            <p className="font-serif-editorial mt-2 text-lg text-[#333333]">
              Message us directly on WhatsApp or visit our Contact page.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildWhatsAppLink(`Salam! I have a question about ${BRAND.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <Link to="/contact" className="btn-secondary">
              Contact Page
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
