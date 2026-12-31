import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, MessageCircle, ShoppingBag, X, Zap } from 'lucide-react';
import { BRAND, buildWhatsAppLink } from '../config/brand';
import { useCart } from '../context/CartContext';
import { StoreChatbot } from './StoreChatbot';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Track Order', to: '/track' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0E0E0E]">
      {/* Floating White Pill Navbar (Black Outline + Black CTA) */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="neo-nav mx-auto flex h-[58px] max-w-[920px] items-center justify-between gap-3 px-3 sm:px-5">
          {/* Left: Brand */}
          <Link to="/" className="flex items-center gap-2 pl-1">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0E0E0E] text-[#C8F558]">
              <Zap className="h-3.5 w-3.5 stroke-[2.5]" />
            </span>
            <span className="font-heading text-sm font-extrabold tracking-tight text-[#0E0E0E] whitespace-nowrap">
              {BRAND.name}
            </span>
          </Link>

          {/* Center Links */}
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `text-[12.5px] font-medium transition whitespace-nowrap ${
                    isActive
                      ? 'font-bold text-[#0E0E0E] underline decoration-[#C8F558] decoration-[3px] underline-offset-4'
                      : 'text-[#0E0E0E]/70 hover:text-[#0E0E0E]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Link
              to="/cart"
              aria-label={`Cart with ${totalItems} items`}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0E0E]/20 bg-white text-[#0E0E0E] transition hover:border-[#0E0E0E] hover:bg-[#C8F558]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0E0E0E] px-1 text-[9.5px] font-bold text-[#C8F558]">
                {totalItems}
              </span>
            </Link>

            <Link to="/shop" className="btn-dark hidden sm:inline-flex">
              Shop Now
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0E0E0E]/20 bg-white text-[#0E0E0E] md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <nav
            className="neo-card mx-auto mt-2.5 max-w-[920px] p-4 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-2.5 text-sm font-semibold ${
                      isActive
                        ? 'bg-[#C8F558] text-[#0E0E0E]'
                        : 'text-[#0E0E0E] hover:bg-[#F4F4F4]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="mt-2 border-t border-[#E5E5E5] px-4 pt-3 text-xs font-medium text-[#666666]"
              >
                Admin Login
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pt-[84px] sm:pt-[94px]">
        <Outlet />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="mt-12 border-t border-[#0E0E0E]/15 bg-white">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[#555555] sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <p className="font-semibold text-[#0E0E0E]">
            © {new Date().getFullYear()} {BRAND.name} · {BRAND.city}
          </p>
          <div className="flex flex-wrap items-center gap-5 font-medium">
            <Link to="/delivery" className="hover:text-[#0E0E0E]">Delivery</Link>
            <Link to="/returns" className="hover:text-[#0E0E0E]">Returns & Warranty</Link>
            <Link to="/privacy" className="hover:text-[#0E0E0E]">Privacy</Link>
            <Link to="/terms" className="hover:text-[#0E0E0E]">Terms</Link>
            <Link to="/contact" className="hover:text-[#0E0E0E]">Contact</Link>
            <Link to="/admin" className="hover:text-[#0E0E0E]">Admin</Link>
          </div>
        </div>
      </footer>

      {/* Floating AI Store Assistant */}
      <StoreChatbot />

      {/* Floating WhatsApp Button */}
      <a
        href={buildWhatsAppLink(`Salam! I have a question about products on ${BRAND.name}.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0E0E0E] bg-[#C8F558] px-4 py-3 text-sm font-bold text-[#0E0E0E] shadow-[0_4px_0_#0E0E0E] transition hover:-translate-y-0.5 hover:bg-[#D7FF6F]"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
