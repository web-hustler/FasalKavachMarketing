import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../../data/marketingData';
import BrandLogo from '../ui/BrandLogo';

/**
 * Sticky glass navbar with scroll-aware shadow, official FasalKavach shield
 * logo lockup, right-aligned navigation links, and mobile drawer.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.pageYOffset || document.documentElement.scrollTop || 0;
      setScrolled(y > 16);

      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`glass-nav sticky top-0 z-50 w-full ${scrolled ? 'scrolled' : ''}`}>
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[68px] gap-3">
          {/* Official FasalKavach Shield Logo Lockup */}
          <a href="#top" className="flex items-center shrink-0 group">
            <BrandLogo variant="light" size="sm" />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-7 ml-auto mr-4 lg:mr-6 text-[0.86rem] font-medium text-ink/70"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`nav-link ${activeId === link.id ? 'is-active font-semibold' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href="#demo"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[0.82rem] font-semibold bg-forest text-white hover:bg-pine active:scale-[0.97] transition-all group"
            >
              <span>Try Live Demo</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>

            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation menu"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-forest/15 bg-white text-forest"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div id="mobile-menu" className="md:hidden pb-4 pt-2 border-t border-forest/10">
            <div className="flex flex-col gap-1.5 text-sm font-medium text-ink/85">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2 rounded-lg hover:bg-mint/60 text-forest"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#demo"
                onClick={() => setMenuOpen(false)}
                className="mt-1 inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-forest text-white font-semibold"
              >
                Try Live Demo →
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
