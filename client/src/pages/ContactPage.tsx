import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND, buildWhatsAppLink } from '../config/brand';

const TOPICS = [
  'Product Question / Video Request',
  'Order Status & Tracking',
  'Warranty or Replacement Claim',
  'Bulk / Wholesale Inquiry',
  'General Feedback',
];

const TICKER = ['fast reply', 'whatsapp direct', 'karachi cod', 'warranty help', '1-2 day delivery'];

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [orderNumber, setOrderNumber] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^03\d{9}$/.test(digits) && !/^923\d{9}$/.test(digits)) {
      setError('Please enter a valid Pakistani mobile number (e.g. 03001234567).');
      return;
    }
    if (message.trim().length < 8) {
      setError('Please share a short message so we can help you properly.');
      return;
    }

    setSubmitted(true);
  };

  const whatsAppPrefill = buildWhatsAppLink(
    `Salam! My name is ${name || '[Name]'}.\nTopic: ${topic}${
      orderNumber ? `\nOrder: ${orderNumber}` : ''
    }\nMessage: ${message || 'I have a question about your appliances.'}`
  );

  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      {/* 1. LIME-AURA HERO */}
      <section className="lime-aura-hero w-full pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider">
                Customer Support
              </span>
              <h1 className="mt-4 font-heading text-[3.2rem] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0E0E0E] sm:text-7xl lg:text-[5.5rem]">
                Contact Us
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <p className="font-serif-editorial text-lg leading-relaxed text-[#222222] sm:text-xl">
                Need a real product video, help with an order, or warranty assistance? Reach our team directly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 3 DIRECT CONTACT NEO-CARDS */}
      <section className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="grid gap-5 md:grid-cols-3">
          {/* WhatsApp (Acid Lime) */}
          <a
            href={buildWhatsAppLink(`Salam! I need help with ${BRAND.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-card flex flex-col justify-between !bg-[#C8F558] p-6"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#0E0E0E] bg-white">
                <MessageCircle className="h-5 w-5" />
              </span>
              <span className="rounded-full border border-[#0E0E0E] bg-[#0E0E0E] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#C8F558]">
                Fastest
              </span>
            </div>
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0E0E0E]/75">
                WhatsApp Direct
              </p>
              <p className="mt-1 font-heading text-xl font-extrabold text-[#0E0E0E]">
                {BRAND.supportPhone}
              </p>
              <p className="mt-1 text-xs text-[#0E0E0E]/80">
                Best for quick photos, videos & order questions.
              </p>
            </div>
          </a>

          {/* Call & Hours (Emerald) */}
          <div className="neo-card flex flex-col justify-between !bg-[#53C66E] p-6">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#0E0E0E] bg-white">
                <Phone className="h-5 w-5" />
              </span>
              <Clock className="h-5 w-5 text-[#0E0E0E]" />
            </div>
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0E0E0E]/75">
                Support Hours
              </p>
              <p className="mt-1 font-heading text-xl font-extrabold text-[#0E0E0E]">
                Mon – Sat
              </p>
              <p className="mt-1 text-xs font-medium text-[#0E0E0E]/85">
                10:00 AM – 8:00 PM PKT
              </p>
            </div>
          </div>

          {/* Email & Location (Warm Peach) */}
          <div className="neo-card flex flex-col justify-between !bg-[#DC8B52] p-6">
            <div className="flex items-center justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border-[1.5px] border-[#0E0E0E] bg-white">
                <Mail className="h-5 w-5" />
              </span>
              <MapPin className="h-5 w-5 text-[#0E0E0E]" />
            </div>
            <div className="mt-8">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0E0E0E]/75">
                Email & Dispatch Hub
              </p>
              <p className="mt-1 font-heading text-lg font-extrabold text-[#0E0E0E] break-all">
                {BRAND.supportEmail}
              </p>
              <p className="mt-1 text-xs text-[#0E0E0E]/85">{BRAND.city}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DETAILED CONTACT FORM + QUICK HELP SIDEBAR */}
      <section className="mx-auto max-w-[1280px] px-5 pb-20 pt-6 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Form */}
          <div className="neo-card p-6 sm:p-9 lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#555555]">
              [ Send a Message ]
            </p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold sm:text-3xl">
              How can we help you today?
            </h2>

            {submitted ? (
              <div className="mt-8 rounded-2xl border-[1.5px] border-[#0E0E0E] bg-[#C8F558] p-6">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-7 w-7 text-[#0E0E0E]" />
                  <h3 className="font-heading text-xl font-extrabold">
                    Message received!
                  </h3>
                </div>
                <p className="mt-3 text-sm text-[#0E0E0E]/85">
                  Thank you, <strong>{name}</strong>. For an even faster response, you can send this exact message directly to our WhatsApp team below.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={whatsAppPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                      setOrderNumber('');
                    }}
                    className="btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {error && (
                  <div className="rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#FFE4D6] px-4 py-3 text-xs font-bold text-[#0E0E0E]">
                    {error}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cName" className="mb-1.5 block text-xs font-bold">
                      Full Name *
                    </label>
                    <input
                      id="cName"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Usman Tariq"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="cPhone" className="mb-1.5 block text-xs font-bold">
                      Mobile Number *
                    </label>
                    <input
                      id="cPhone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03001234567"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cTopic" className="mb-1.5 block text-xs font-bold">
                      Topic *
                    </label>
                    <select
                      id="cTopic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="input-field"
                    >
                      {TOPICS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cOrder" className="mb-1.5 block text-xs font-bold">
                      Order Number (optional)
                    </label>
                    <input
                      id="cOrder"
                      type="text"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e.target.value)}
                      placeholder="ORD-2026-1234"
                      className="input-field uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="cMessage" className="mb-1.5 block text-xs font-bold">
                    Message *
                  </label>
                  <textarea
                    id="cMessage"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us which appliance you are asking about or how we can help..."
                    className="input-field"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button type="submit" className="btn-primary">
                    <Send className="h-4 w-4" />
                    Send Message
                  </button>
                  <a
                    href={whatsAppPrefill}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Open in WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5 lg:col-span-5">
            <div className="neo-card !bg-[#0E0E0E] p-7 text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C8F558]">
                Before You Message
              </p>
              <h3 className="mt-2 font-heading text-2xl font-extrabold text-white">
                Quick Self-Service Links
              </h3>
              <div className="mt-6 space-y-3">
                <Link
                  to="/track"
                  className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold transition hover:border-[#C8F558] hover:text-[#C8F558]"
                >
                  <span>Track Your Order</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/delivery"
                  className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold transition hover:border-[#C8F558] hover:text-[#C8F558]"
                >
                  <span>Delivery Timings & Fees</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/returns"
                  className="flex items-center justify-between rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold transition hover:border-[#C8F558] hover:text-[#C8F558]"
                >
                  <span>7-Day Warranty & Returns</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="neo-card p-7">
              <h3 className="font-heading text-lg font-extrabold">
                Filing a Warranty Claim?
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#444444]">
                <li>• Keep your order number ready (e.g. `ORD-2026-1234`).</li>
                <li>• Share a short video showing the defect or issue.</li>
                <li>• Message us within 7 days of receiving your parcel.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BLACK KINETIC TICKER */}
      <div className="w-full overflow-hidden border-y-[1.5px] border-[#0E0E0E] bg-[#0E0E0E] py-4">
        <div className="animate-marquee items-center gap-8">
          {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((word, i) => (
            <span
              key={`${word}-${i}`}
              className="inline-flex items-center gap-6 px-3 font-heading text-2xl font-extrabold"
            >
              <span className={i % 2 === 0 ? 'text-white' : 'text-[#C8F558]'}>
                {word}
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#53C66E]" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
