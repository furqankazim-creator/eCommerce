import { FormEvent, useState } from 'react';
import { Bot, MessageCircle, Send, X } from 'lucide-react';
import { BRAND, buildWhatsAppLink, formatPrice } from '../config/brand';
import { PRODUCTS } from '../data/catalog';

interface ChatMsg {
  role: 'bot' | 'user';
  text: string;
}

const QUICK_PROMPTS = [
  'Cash on Delivery?',
  'Delivery time?',
  'Best kettle?',
  'Warranty policy?',
];

function getBotReply(input: string): string {
  const q = input.toLowerCase();

  if (q.includes('cod') || q.includes('cash') || q.includes('payment')) {
    return `Yes! We offer Cash on Delivery across Karachi only, with no account needed. Delivery is free above ${formatPrice(BRAND.freeDeliveryThreshold)}.`;
  }
  if (q.includes('delivery') || q.includes('time') || q.includes('shipping') || q.includes('days')) {
    return 'Currently we deliver only within Karachi. Most areas receive orders within 1–2 working days after confirmation.';
  }
  if (q.includes('warranty') || q.includes('return') || q.includes('replace')) {
    return 'Most appliances include a 7-day checking & replacement warranty against manufacturing defects. Every unit is tested before dispatch.';
  }
  if (q.includes('track')) {
    return 'You can track your order anytime on the Track Order page using your order number + mobile number.';
  }
  if (q.includes('kettle')) {
    const k = PRODUCTS.find((p) => p.slug === 'stainless-steel-electric-kettle-18l');
    if (k) {
      return `Our popular kettle is the ${k.title} (${formatPrice(k.sellingPrice)}, ${k.specs.wattage}, ${k.specs.capacity}). Want a live video? Tap WhatsApp below!`;
    }
  }
  if (q.includes('chopper') || q.includes('blender')) {
    const c = PRODUCTS.find((p) => p.slug === 'electric-meat-vegetable-chopper-2l');
    if (c) {
      return `Check out our ${c.title} (${formatPrice(c.sellingPrice)}, ${c.specs.wattage}, ${c.specs.capacity}). We also have a manual drum chopper for Rs. 1,299!`;
    }
  }
  if (q.includes('trimmer') || q.includes('beard') || q.includes('t9')) {
    const t = PRODUCTS.find((p) => p.slug === 'mens-t9-beard-trimmer');
    if (t) {
      return `Our ${t.title} is ${formatPrice(t.sellingPrice)} (${t.specs.capacity}, metal body, USB rechargeable).`;
    }
  }
  if (q.includes('heater') || q.includes('winter')) {
    const h = PRODUCTS.find((p) => p.slug === 'compact-electric-room-heater-2000w');
    if (h) {
      return `For winter, check out our ${h.title} (${formatPrice(h.sellingPrice)}) and Rechargeable Hot Water Bag (Rs. 899)!`;
    }
  }
  if (q.includes('attar') || q.includes('perfume')) {
    const a = PRODUCTS.find((p) => p.slug === 'pure-attar-6ml');
    if (a) {
      return `We carry ${a.title} (${formatPrice(a.sellingPrice)}) and Fresh Woody Impression Perfume (Rs. 587) — both ready for Karachi COD.`;
    }
  }
  return `Thanks for asking! I can help with Karachi COD, delivery times, warranty, kettles, choppers, heaters, T9 trimmers, attar, or tracking. Tap "Talk to a human on WhatsApp" below for photos or videos.`;
}

export function StoreChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: 'bot',
      text: `Salam! I'm the ${BRAND.name} assistant. Ask me about Cash on Delivery, wattage, delivery times, or warranty!`,
    },
  ]);

  const sendText = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'bot', text: getBotReply(trimmed) },
    ]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendText(input);
  };

  return (
    <>
      {/* Floating AI Assistant Toggle Button (high contrast on both light & dark backgrounds) */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open store assistant"
        className="fixed bottom-5 left-5 z-50 inline-flex items-center gap-2 rounded-full border-2 border-[#0E0E0E] bg-white px-4 py-2.5 text-sm font-extrabold text-[#0E0E0E] shadow-[0_4px_0_#0E0E0E,0_0_0_2px_rgba(200,245,88,0.85)] transition hover:-translate-y-0.5 hover:bg-[#C8F558]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0E0E0E] text-[#C8F558]">
          {open ? <X className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
        </span>
        <span className="hidden sm:inline">{open ? 'Close' : 'AI Help'}</span>
      </button>

      {/* Chat Panel */}
      {open && (
        <div className="neo-card fixed bottom-20 left-5 z-50 flex w-[calc(100vw-2.5rem)] max-w-[340px] flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#0E0E0E] bg-[#0E0E0E] text-[#C8F558]">
                <Bot className="h-4 w-4" />
              </span>
              <div>
                <p className="font-heading text-xs font-extrabold">Store Assistant</p>
                <p className="text-[10px] font-semibold text-[#0E0E0E]/75">
                  Instant Store FAQ Help
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-full p-1 hover:bg-black/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="max-h-64 space-y-2.5 overflow-y-auto bg-white p-3.5 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`rounded-xl px-3 py-2 leading-relaxed ${
                  m.role === 'user'
                    ? 'ml-8 border border-[#0E0E0E] bg-[#0E0E0E] font-medium text-white'
                    : 'mr-6 border border-[#0E0E0E]/20 bg-[#F4F5F2] text-[#0E0E0E]'
                }`}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* Quick prompts */}
          <div className="flex flex-wrap gap-1.5 border-t border-[#0E0E0E]/10 bg-[#FAFBF7] px-3 py-2">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendText(q)}
                className="rounded-full border border-[#0E0E0E]/30 bg-white px-2.5 py-1 text-[10px] font-bold hover:border-[#0E0E0E] hover:bg-[#C8F558]"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t-[1.5px] border-[#0E0E0E] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about COD, specs..."
              className="flex-1 rounded-full border border-[#0E0E0E]/25 px-3 py-1.5 text-xs focus:border-[#0E0E0E] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0E0E0E] bg-[#C8F558] hover:bg-[#0E0E0E] hover:text-[#C8F558]"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>

          <a
            href={buildWhatsAppLink(`Salam! I have a question from ${BRAND.name} chat.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 border-t border-[#0E0E0E]/15 bg-[#0E0E0E] py-2 text-[11px] font-bold text-[#C8F558] hover:underline"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Talk to a human on WhatsApp
          </a>
        </div>
      )}
    </>
  );
}
