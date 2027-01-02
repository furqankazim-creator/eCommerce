import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Play, X } from 'lucide-react';
import { BRAND, buildWhatsAppLink, formatPrice } from '../config/brand';
import { PRODUCTS } from '../data/catalog';

interface DemoReel {
  id: string;
  title: string;
  duration: string;
  productSlug: string;
  price: number;
  thumbnail: string;
  caption: string;
  accent: string;
}

function findBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
}

const DEMO_REELS: DemoReel[] = [
  {
    id: 'reel-1',
    title: '1.8L Kettle Boil Test',
    duration: '0:32',
    productSlug: findBySlug('stainless-steel-electric-kettle-18l').slug,
    price: findBySlug('stainless-steel-electric-kettle-18l').sellingPrice,
    thumbnail: findBySlug('stainless-steel-electric-kettle-18l').images[0],
    caption: 'Real boiling demo, auto shut-off check, and cord base overview.',
    accent: '#C8F558',
  },
  {
    id: 'reel-2',
    title: '2L Chopper Prep Clip',
    duration: '0:45',
    productSlug: findBySlug('electric-meat-vegetable-chopper-2l').slug,
    price: findBySlug('electric-meat-vegetable-chopper-2l').sellingPrice,
    thumbnail: findBySlug('electric-meat-vegetable-chopper-2l').images[0],
    caption: '4 stainless S-blades chopping onions and herbs in seconds.',
    accent: '#53C66E',
  },
  {
    id: 'reel-3',
    title: '2000W Room Heater Test',
    duration: '0:28',
    productSlug: findBySlug('compact-electric-room-heater-2000w').slug,
    price: findBySlug('compact-electric-room-heater-2000w').sellingPrice,
    thumbnail: findBySlug('compact-electric-room-heater-2000w').images[0],
    caption: 'Two heat modes, safety cut-off, and warm airflow preview.',
    accent: '#DC8B52',
  },
  {
    id: 'reel-4',
    title: 'T9 Trimmer Blade Check',
    duration: '0:35',
    productSlug: findBySlug('mens-t9-beard-trimmer').slug,
    price: findBySlug('mens-t9-beard-trimmer').sellingPrice,
    thumbnail: findBySlug('mens-t9-beard-trimmer').images[0],
    caption: 'Metal body finish, zero-gap T-blade, and 4 guide combs included.',
    accent: '#C8F558',
  },
];

export function VideoShowcaseSection() {
  const [activeReel, setActiveReel] = useState<DemoReel | null>(null);

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-3 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wider">
            Video Demos
          </span>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0E0E0E] sm:text-4xl">
            See It Before You Order
          </h2>
          <p className="mt-1.5 max-w-lg text-xs text-[#555555] sm:text-sm">
            Real product demo &amp; packing preview slots. Upload your own Cloudinary videos anytime from the Admin panel in Phase 2.
          </p>
        </div>

        <a
          href={buildWhatsAppLink(
            `Salam! Please send me a live product video from ${BRAND.name}.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary text-xs"
        >
          <MessageCircle className="h-4 w-4" />
          Request Live Video
        </a>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
        {DEMO_REELS.map((reel) => (
          <button
            key={reel.id}
            type="button"
            onClick={() => setActiveReel(reel)}
            className="neo-card group relative overflow-hidden text-left"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0E0E0E]">
              <img
                src={reel.thumbnail}
                alt={reel.title}
                loading="lazy"
                className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

              <span
                className="absolute right-3 top-3 rounded-full border border-[#0E0E0E] px-2 py-0.5 text-[10px] font-bold text-[#0E0E0E]"
                style={{ backgroundColor: reel.accent }}
              >
                {reel.duration}
              </span>

              <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] text-[#0E0E0E] shadow-[0_3px_0_#0E0E0E] transition group-hover:scale-110">
                <Play className="ml-0.5 h-5 w-5 fill-[#0E0E0E]" />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-3.5 text-white">
                <p className="font-heading text-sm font-bold leading-snug">
                  {reel.title}
                </p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#C8F558]">
                  {formatPrice(reel.price)}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Preview Modal */}
      {activeReel && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="neo-card relative w-full max-w-md overflow-hidden p-5">
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border-[1.5px] border-[#0E0E0E] bg-white hover:bg-[#C8F558]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="overflow-hidden rounded-xl border-[1.5px] border-[#0E0E0E] bg-[#0E0E0E]">
              <img
                src={activeReel.thumbnail}
                alt={activeReel.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            <div className="mt-4">
              <span className="inline-block rounded-full border border-[#0E0E0E] bg-[#C8F558] px-2.5 py-0.5 text-[10px] font-bold uppercase">
                Demo Slot ({activeReel.duration})
              </span>
              <h3 className="mt-2 font-heading text-xl font-extrabold">
                {activeReel.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#555555]">
                {activeReel.caption} Connect your real Cloudinary MP4 URL in the Admin Panel to stream live video right inside this modal.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link
                  to={`/product/${activeReel.productSlug}`}
                  onClick={() => setActiveReel(null)}
                  className="btn-primary flex-1 text-xs"
                >
                  View Product
                </Link>
                <a
                  href={buildWhatsAppLink(
                    `Salam! Please send me the live demo video for "${activeReel.title}".`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 text-xs"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Video
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
