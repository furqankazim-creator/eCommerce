import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Instagram,
  MessageCircle,
  PlayCircle,
  Share2,
  Youtube,
} from 'lucide-react';
import { BRAND, buildWhatsAppLink } from '../config/brand';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3500);
  };

  return (
    <footer className="relative mt-20 w-full overflow-hidden bg-[#0E0E0E] text-white">
      {/* Architectural Stepped Notch Top Edge */}
      <div
        aria-hidden="true"
        className="relative h-8 w-full bg-white sm:h-11"
      >
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="block h-full w-full"
        >
          <path
            d="M0,48 L0,0 L48,48 L360,48 L415,12 L790,12 L845,0 L1255,0 L1320,48 L1440,48 Z"
            fill="#0E0E0E"
          />
        </svg>
      </div>

      {/* Main Dark Footer Canvas */}
      <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-10 sm:px-8 sm:pb-16 lg:px-12 lg:pt-12">
        {/* Top Row: Brand Tagline + 3 Clean Columns */}
        <div className="grid gap-10 pb-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <BrandLogo variant="light" size={36} />
              <span className="font-serif-editorial text-2xl font-bold tracking-tight text-white">
                {BRAND.name}
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-white/75 sm:text-[13px]">
              Honest everyday essentials &amp; appliances delivered across Karachi with Cash on Delivery.
            </p>
          </div>

          <div className="space-y-2.5 text-sm font-semibold lg:col-span-3">
            <Link to="/shop" className="block text-white/90 transition hover:text-[#C8F558]">
              Shop All
            </Link>
            <Link to="/about" className="block text-white/90 transition hover:text-[#C8F558]">
              About Us
            </Link>
            <Link to="/track" className="block text-white/90 transition hover:text-[#C8F558]">
              Track Order
            </Link>
          </div>

          <div className="space-y-2.5 text-sm font-semibold lg:col-span-3">
            <Link to="/delivery" className="block text-white/90 transition hover:text-[#C8F558]">
              Delivery (Karachi)
            </Link>
            <Link to="/returns" className="block text-white/90 transition hover:text-[#C8F558]">
              Returns &amp; Warranty
            </Link>
            <Link to="/contact" className="block text-white/90 transition hover:text-[#C8F558]">
              Contact
            </Link>
          </div>

          <div className="space-y-2.5 text-sm font-semibold lg:col-span-2">
            <Link to="/privacy" className="block text-white/90 transition hover:text-[#C8F558]">
              Privacy
            </Link>
            <Link to="/terms" className="block text-white/90 transition hover:text-[#C8F558]">
              Terms
            </Link>
            <Link to="/admin" className="block text-white/60 transition hover:text-[#C8F558]">
              Admin
            </Link>
          </div>
        </div>

        {/* Floating Micro-Label tucked on right notch edge */}
        <div className="mb-1.5 flex justify-end pr-4 sm:pr-8">
          <span className="text-[10.5px] font-semibold tracking-wide text-[#C8F558]">
            Cash on Delivery · Karachi Only · 1–2 Working Days
          </span>
        </div>

        {/* Signature Notched Light Card */}
        <div className="relative overflow-hidden rounded-[1.75rem] rounded-tl-[2.5rem] bg-[#F7F9F2] px-6 py-8 text-[#0E0E0E] shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:px-10 sm:py-10">
          {/* Upper Row: Massive Italic Brand Wordmark + CTA Pill */}
          <div className="flex flex-wrap items-start justify-between gap-6">
            <Link
              to="/"
              className="font-serif-editorial text-5xl font-semibold leading-none tracking-[-0.03em] text-[#0E0E0E] sm:text-6xl lg:text-[4.6rem]"
            >
              {BRAND.name}
              <sup className="ml-1 font-heading text-xs font-bold not-italic align-super">
                TM
              </sup>
            </Link>

            <a
              href={buildWhatsAppLink(
                `Salam! I have a question about products at ${BRAND.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-5 py-2.5 text-xs font-extrabold text-[#0E0E0E] shadow-[0_3px_0_#0E0E0E] transition hover:-translate-y-0.5 hover:bg-[#D7FF6F]"
            >
              <MessageCircle className="h-4 w-4" />
              Order on WhatsApp?
            </a>
          </div>

          {/* Lower Row: Newsletter Pill Form + Info + Social Icons */}
          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-heading text-2xl font-extrabold tracking-tight text-[#0E0E0E]">
                Restock Alerts
              </p>

              {subscribed ? (
                <div className="mt-3 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-5 py-3 text-xs font-bold">
                  <CheckCircle2 className="h-4 w-4" />
                  Subscribed! We&apos;ll notify you on new arrivals.
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="mt-3 flex max-w-sm items-center rounded-full border-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] p-1.5 pl-5"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email"
                    aria-label="Email for restock alerts"
                    className="w-full bg-transparent text-sm text-white placeholder:text-white/55 focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C8F558] text-[#0E0E0E] transition hover:bg-white"
                  >
                    <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                  </button>
                </form>
              )}
            </div>

            <div className="lg:col-span-4">
              <p className="text-[11.5px] leading-relaxed text-[#444444]">
                Every week we add practical home, winter, kitchen, and daily-use essentials in Karachi. Drop your email for restock &amp; Ramadan arrival alerts.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3 lg:col-span-3 lg:justify-end">
              {[
                { label: 'Instagram', icon: Instagram, href: '#' },
                { label: 'Videos', icon: PlayCircle, href: '#' },
                { label: 'YouTube', icon: Youtube, href: '#' },
                { label: 'Share', icon: Share2, href: '#' },
                {
                  label: 'WhatsApp',
                  icon: MessageCircle,
                  href: buildWhatsAppLink(`Salam! I found ${BRAND.name}.`),
                },
              ].map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border-[1.5px] border-[#0E0E0E] bg-white text-[#0E0E0E] transition hover:-translate-y-0.5 hover:bg-[#C8F558]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Micro Copy */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/55">
          <p>No spam — only real restock alerts &amp; seasonal arrivals.</p>
          <p>
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
