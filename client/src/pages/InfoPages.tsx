import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Truck,
  XCircle,
} from 'lucide-react';
import { BRAND, buildWhatsAppLink, formatPrice } from '../config/brand';

function PolicyHero({
  badge,
  title,
  subtitle,
  updated,
}: {
  badge: string;
  title: string;
  subtitle: string;
  updated?: string;
}) {
  return (
    <section className="lime-aura-hero w-full pb-12 pt-10 sm:pb-16 sm:pt-14">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider">
              {badge}
            </span>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[0.98] tracking-[-0.04em] sm:text-6xl">
              {title}
            </h1>
            {updated && (
              <p className="mt-3 text-xs font-semibold text-[#555555]">
                Last updated: {updated}
              </p>
            )}
          </div>
          <div className="lg:col-span-4 lg:pb-1">
            <p className="font-serif-editorial text-lg leading-relaxed text-[#222222]">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                               DELIVERY PAGE                                */
/* -------------------------------------------------------------------------- */
export function DeliveryPage() {
  const zones = [
    {
      zone: 'Central & East Karachi',
      areas: 'Gulshan-e-Iqbal, Gulistan-e-Jauhar, PECHS, Bahadurabad, Federal B Area, Tariq Road',
      time: '1 Working Day',
      fee: formatPrice(BRAND.defaultDeliveryFee),
    },
    {
      zone: 'South Karachi',
      areas: 'DHA, Clifton, Saddar, Bath Island, Defence View, Shahrah-e-Faisal',
      time: '1–2 Working Days',
      fee: formatPrice(BRAND.defaultDeliveryFee),
    },
    {
      zone: 'North & Outer Karachi',
      areas: 'North Nazimabad, Nazimabad, Malir, Korangi, Scheme 33, Gulzar-e-Hijri',
      time: '1–2 Working Days',
      fee: formatPrice(BRAND.defaultDeliveryFee + 50),
    },
  ];

  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      <PolicyHero
        badge="Karachi Only · COD"
        title="Delivery Information"
        subtitle="Fast, predictable Cash on Delivery across Karachi with honest delivery fees shown upfront."
      />

      <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-12">
        {/* 3 Highlight Cards */}
        <div className="grid gap-5 md:grid-cols-3">
          <div className="neo-card !bg-[#C8F558] p-6">
            <Truck className="h-7 w-7 text-[#0E0E0E]" />
            <h2 className="mt-5 font-heading text-2xl font-extrabold">1–2 Working Days</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#0E0E0E]/85">
              Orders confirmed before 4:00 PM PKT are prioritized for next-day dispatch inside Karachi.
            </p>
          </div>
          <div className="neo-card !bg-[#53C66E] p-6">
            <PackageCheck className="h-7 w-7 text-[#0E0E0E]" />
            <h2 className="mt-5 font-heading text-2xl font-extrabold">
              Free Above {formatPrice(BRAND.freeDeliveryThreshold)}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#0E0E0E]/85">
              Standard flat fee starts from {formatPrice(BRAND.defaultDeliveryFee)} — no surprise charges at the door.
            </p>
          </div>
          <div className="neo-card !bg-[#DC8B52] p-6">
            <MapPin className="h-7 w-7 text-[#0E0E0E]" />
            <h2 className="mt-5 font-heading text-2xl font-extrabold">Karachi Only</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#0E0E0E]/85">
              We currently deliver strictly inside Karachi so every parcel stays fast, safe, and easy to support.
            </p>
          </div>
        </div>

        {/* Zone Table */}
        <div className="mt-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#555555]">
            [ Delivery Zones & Fees ]
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border-[1.5px] border-[#0E0E0E] bg-white shadow-[0_5px_0_#0E0E0E]">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="border-b-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] text-xs uppercase tracking-wider text-[#C8F558]">
                <tr>
                  <th className="px-5 py-3.5 font-bold">Karachi Zone</th>
                  <th className="px-5 py-3.5 font-bold">Covered Areas</th>
                  <th className="px-5 py-3.5 font-bold">Estimated Time</th>
                  <th className="px-5 py-3.5 font-bold">Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0E0E0E]/15 text-xs">
                {zones.map((z) => (
                  <tr key={z.zone} className="hover:bg-[#F7F9F0]">
                    <td className="px-5 py-4 font-heading font-bold">{z.zone}</td>
                    <td className="px-5 py-4 text-[#444444]">{z.areas}</td>
                    <td className="px-5 py-4 font-semibold">{z.time}</td>
                    <td className="px-5 py-4 font-extrabold">{z.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Delivery Rules */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="neo-card p-6 sm:p-7">
            <Clock className="h-5 w-5 text-[#0E0E0E]" />
            <h3 className="mt-3 font-heading text-xl font-extrabold">Before Rider Dispatches</h3>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#444444]">
              <li>• Keep your mobile number active so our rider can confirm your exact street/landmark.</li>
              <li>• Every appliance is tested and bubble-wrapped before leaving our Karachi dispatch hub.</li>
              <li>• You receive your Order Number right after checkout for easy tracking.</li>
            </ul>
          </div>
          <div className="neo-card p-6 sm:p-7">
            <MessageCircle className="h-5 w-5 text-[#0E0E0E]" />
            <h3 className="mt-3 font-heading text-xl font-extrabold">Need Urgent Delivery?</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#444444]">
              Message us on WhatsApp with your Karachi area name and product title. Same-day rider availability can be confirmed quickly during working hours (Mon–Sat, 10 AM–8 PM).
            </p>
            <a
              href={buildWhatsAppLink(`Salam! Can I get same-day delivery in Karachi from ${BRAND.name}?`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 text-xs"
            >
              Ask on WhatsApp
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                            RETURNS & WARRANTY                              */
/* -------------------------------------------------------------------------- */
export function ReturnsPage() {
  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      <PolicyHero
        badge="Buyer Protection"
        title="Returns & Warranty"
        subtitle="Simple, fair 7-day checking and replacement warranty on manufacturing defects."
      />

      <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-12">
        {/* Covered vs Not Covered */}
        <div className="grid gap-6 md:grid-cols-2">
          <div className="neo-card !bg-[#53C66E] p-7">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="h-6 w-6 text-[#0E0E0E]" />
              <h2 className="font-heading text-2xl font-extrabold">What IS Covered</h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm font-medium text-[#0E0E0E]/90">
              <li>• Appliance dead on arrival or not powering on</li>
              <li>• Heating element or motor manufacturing defect within 7 days</li>
              <li>• Wrong item delivered compared to your order summary</li>
              <li>• Transit damage clearly visible upon unboxing (with short video)</li>
              <li>• Missing attachments or accessories listed in the product description</li>
            </ul>
          </div>

          <div className="neo-card !bg-[#DC8B52] p-7">
            <div className="flex items-center gap-2.5">
              <XCircle className="h-6 w-6 text-[#0E0E0E]" />
              <h2 className="font-heading text-2xl font-extrabold">What Is NOT Covered</h2>
            </div>
            <ul className="mt-5 space-y-3 text-sm font-medium text-[#0E0E0E]/90">
              <li>• Physical drops, cracks, or water damage caused after delivery</li>
              <li>• Voltage surge burnouts from unstable power or wrong adapters</li>
              <li>• Misuse (e.g., running electric kettle dry or overloading chopper jar)</li>
              <li>• Claims reported after the 7-day checking window (unless product lists longer warranty)</li>
              <li>• Items returned without original box, cord base, or attachments</li>
            </ul>
          </div>
        </div>

        {/* 4-Step Claim Process */}
        <div className="mt-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#555555]">
            [ Claim Process ]
          </p>
          <h2 className="mt-2 font-heading text-3xl font-extrabold">
            How to file a replacement claim
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: '01', t: 'Record Video', d: 'Take a 15–30 second clip showing the issue clearly.' },
              { n: '02', t: 'WhatsApp Us', d: 'Send your Order Number and video to our support chat.' },
              { n: '03', t: 'Quick Review', d: 'Our Karachi team verifies the defect within 1 working day.' },
              { n: '04', t: 'Replacement', d: 'We arrange a replacement unit or store resolution.' },
            ].map((s) => (
              <div key={s.n} className="neo-card p-6">
                <span className="inline-block rounded-full border border-[#0E0E0E] bg-[#C8F558] px-3 py-0.5 text-xs font-extrabold">
                  {s.n}
                </span>
                <h3 className="mt-4 font-heading text-lg font-extrabold">{s.t}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555555]">{s.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="neo-card mt-12 flex flex-col items-start justify-between gap-5 !bg-[#0E0E0E] p-7 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h3 className="font-heading text-2xl font-extrabold text-white">
              Need to report an issue with your order?
            </h3>
            <p className="mt-1 text-xs text-white/75">
              Keep your order number handy and message us directly on WhatsApp.
            </p>
          </div>
          <a
            href={buildWhatsAppLink(`Salam! I need help with a warranty/return claim at ${BRAND.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            Start Claim on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               PRIVACY POLICY                               */
/* -------------------------------------------------------------------------- */
export function PrivacyPage() {
  const sections = [
    {
      title: '1. Information We Collect',
      body: 'Because we offer guest Cash on Delivery checkout with no account required, we only collect the minimum information needed to fulfill your order: your full name, Pakistani mobile number, Karachi area, street address, and optional notes submitted through our Contact form.',
    },
    {
      title: '2. How We Use Your Data',
      body: 'Your details are used strictly to confirm your order, coordinate rider delivery inside Karachi, send order tracking updates, handle 7-day warranty claims, and prevent duplicate or spam COD orders.',
    },
    {
      title: '3. Sharing With Third Parties',
      body: 'We never sell, rent, or trade your personal information. Order delivery details are shared only with the local rider or courier partner assigned to deliver your parcel.',
    },
    {
      title: '4. Analytics & Ad Pixels',
      body: 'When enabled in production, Meta Pixel and TikTok Pixel may measure anonymized storefront events (such as page view, add to cart, and purchase confirmation) to help us show relevant appliance ads without exposing your street address.',
    },
    {
      title: '5. Data Security & Retention',
      body: 'Admin routes are protected with encrypted passwords, HTTP-only sessions, input validation, and rate limiting. Order history is kept solely for warranty verification, accounting, and refusing repeat fake/refused COD parcels.',
    },
    {
      title: '6. Your Rights & Contact',
      body: `You may request correction or deletion of your contact information anytime (except active warranty or accounting records) by emailing ${BRAND.supportEmail} or messaging us on WhatsApp at ${BRAND.supportPhone}.`,
    },
  ];

  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      <PolicyHero
        badge="Legal · Privacy"
        title="Privacy Policy"
        subtitle="We collect only what is necessary to deliver your Karachi order safely — never selling your data."
        updated="December 2026"
      />

      <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-2">
          {sections.map((s) => (
            <div key={s.title} className="neo-card p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#0E0E0E]">
                <Lock className="h-4 w-4 shrink-0" />
                <h2 className="font-heading text-lg font-extrabold">{s.title}</h2>
              </div>
              <p className="mt-3 text-xs leading-[1.8] text-[#444444] sm:text-sm">
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                            TERMS & CONDITIONS                              */
/* -------------------------------------------------------------------------- */
export function TermsPage() {
  const clauses = [
    {
      title: '1. Karachi-Only Service Area',
      body: 'Orders placed through this website are currently accepted and delivered strictly within Karachi, Pakistan. Orders with addresses outside Karachi may be cancelled after notification.',
    },
    {
      title: '2. Pricing & Server-Side Verification',
      body: 'All product prices are listed in Pakistani Rupees (PKR). To ensure accuracy and prevent tampering, final item prices, delivery fees, and order totals are verified on our server before dispatch.',
    },
    {
      title: '3. Cash on Delivery & Refused Parcels',
      body: 'Cash on Delivery requires the buyer to be reachable on the provided mobile number. Repeated refused parcels or fake/duplicate orders from the same source may be rate-limited or blocked from future COD checkout.',
    },
    {
      title: '4. Product Specifications & Appearance',
      body: 'We list honest wattage, capacity, and 220–240V / 50Hz details. Minor shade variations may occur due to screen calibration or supplier packaging updates.',
    },
    {
      title: '5. Warranty & Liability',
      body: 'Warranty coverage is strictly limited to the duration and terms stated on each product page and our Returns & Warranty policy. We are not liable for damage caused by electrical surges or improper usage.',
    },
    {
      title: '6. Changes to Terms',
      body: 'We may update these terms as our store expands into more categories or cities. Continued use of the website indicates acceptance of the latest published terms.',
    },
  ];

  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      <PolicyHero
        badge="Legal · Terms"
        title="Terms & Conditions"
        subtitle="Clear, plain-English rules covering pricing, Karachi Cash on Delivery, and buyer protection."
        updated="December 2026"
      />

      <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-12">
        <div className="space-y-4">
          {clauses.map((c) => (
            <div key={c.title} className="neo-card p-6 sm:p-7">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#0E0E0E] bg-[#C8F558]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h2 className="font-heading text-lg font-extrabold">{c.title}</h2>
                  <p className="mt-2 text-xs leading-[1.8] text-[#444444] sm:text-sm">
                    {c.body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Link to="/contact" className="btn-primary">
            Have a Question? Contact Us
          </Link>
          <Link to="/shop" className="btn-secondary">
            Return to Shop
          </Link>
        </div>
      </section>
    </div>
  );
}
