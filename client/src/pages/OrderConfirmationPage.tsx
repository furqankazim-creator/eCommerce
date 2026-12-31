import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppLink, formatPrice } from '../config/brand';

interface OrderPreview {
  orderNumber: string;
  name: string;
  phone: string;
  city: string;
  address: string;
  subtotal: number;
  deliveryFee: number;
  total: number;
  items: { title: string; quantity: number; unitPrice: number }[];
}

export function OrderConfirmationPage() {
  const { orderNumber } = useParams();
  let order: OrderPreview | null = null;

  try {
    const raw = sessionStorage.getItem('last_order_preview');
    if (raw) {
      const parsed = JSON.parse(raw) as OrderPreview;
      if (parsed.orderNumber === orderNumber) order = parsed;
    }
  } catch {
    order = null;
  }

  return (
    <section className="lime-aura-hero w-full px-5 py-16 sm:px-8 sm:py-24">
      <div className="neo-card mx-auto max-w-2xl p-8 text-center sm:p-11">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-[1.5px] border-[#0E0E0E] bg-[#53C66E] shadow-[0_4px_0_#0E0E0E]">
          <CheckCircle2 className="h-8 w-8 text-[#0E0E0E]" />
        </div>

        <h1 className="mt-6 font-heading text-3xl font-extrabold sm:text-4xl">
          Order Confirmed!
        </h1>
        <p className="font-serif-editorial mt-2 text-lg text-[#333333]">
          Thank you for ordering with {BRAND.name}. Keep your order number for tracking.
        </p>

        <div className="mt-6 rounded-2xl border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-5 py-4 shadow-[0_3px_0_#0E0E0E]">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em]">
            Order Number
          </p>
          <p className="mt-1 font-heading text-3xl font-extrabold tracking-tight">
            {orderNumber}
          </p>
        </div>

        {order && (
          <div className="mt-7 space-y-2.5 border-t-[1.5px] border-[#0E0E0E]/15 pt-6 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-[#555555]">Customer</span>
              <span className="font-bold">{order.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#555555]">Mobile</span>
              <span className="font-bold">{order.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#555555]">City</span>
              <span className="font-bold">{order.city}</span>
            </div>
            <div className="flex justify-between border-t-[1.5px] border-[#0E0E0E] pt-3 font-heading text-base font-extrabold">
              <span>Amount Due (COD)</span>
              <span>{formatPrice(order.total)}</span>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/track" className="btn-primary">
            Track Order
          </Link>
          <a
            href={buildWhatsAppLink(
              `Salam! I just placed order ${orderNumber} on ${BRAND.name}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Support
          </a>
        </div>
      </div>
    </section>
  );
}
