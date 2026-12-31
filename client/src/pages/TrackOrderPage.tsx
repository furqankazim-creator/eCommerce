import { FormEvent, useState } from 'react';
import { PackageSearch } from 'lucide-react';

const STATUS_STEPS = ['New', 'Confirmed', 'Packed', 'Shipped', 'Delivered'];

export function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setMessage(
      `Live order lookup for ${orderNumber.toUpperCase()} will connect to MongoDB in Phase 5. Both order number and mobile number are verified on the server before showing status.`
    );
  };

  return (
    <div className="w-full bg-white text-[#0E0E0E]">
      <section className="lime-aura-hero w-full px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-xl">
          <div className="neo-card p-7 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#C8F558] shadow-[0_3px_0_#0E0E0E]">
              <PackageSearch className="h-6 w-6 text-[#0E0E0E]" />
            </div>

            <h1 className="mt-5 font-heading text-3xl font-extrabold sm:text-4xl">
              Track Your Order
            </h1>
            <p className="mt-2 text-sm text-[#555555]">
              Enter your order number and the mobile number used at checkout to see live delivery status and courier tracking.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="orderNumber" className="mb-1.5 block text-xs font-bold">
                  Order Number
                </label>
                <input
                  id="orderNumber"
                  type="text"
                  required
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="ORD-2026-1234"
                  className="input-field uppercase"
                />
              </div>

              <div>
                <label htmlFor="trackPhone" className="mb-1.5 block text-xs font-bold">
                  Mobile Number
                </label>
                <input
                  id="trackPhone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03001234567"
                  className="input-field"
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Check Order Status
              </button>
            </form>

            {message && (
              <div className="mt-5 rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#C8F558]/60 p-4 text-xs font-medium leading-relaxed">
                {message}
              </div>
            )}

            {/* Status Pipeline Preview */}
            <div className="mt-8 border-t-[1.5px] border-[#0E0E0E]/15 pt-6">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#555555]">
                Order Status Stages
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {STATUS_STEPS.map((st, idx) => (
                  <span
                    key={st}
                    className={`rounded-full border-[1.5px] border-[#0E0E0E] px-3 py-1 text-[11px] font-bold ${
                      idx === 0 ? 'bg-[#C8F558]' : idx === 4 ? 'bg-[#53C66E]' : 'bg-[#F4F5F2]'
                    }`}
                  >
                    {idx + 1}. {st}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
