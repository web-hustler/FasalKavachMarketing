import { NAV_LINKS } from '../../data/marketingData';
import BrandLogo from '../ui/BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-[#FAFCF9] pt-16 relative z-10">
      {/* Layered Terraced Field Ribbon Waves aligned with brand palette */}
      <div className="leading-none -mb-px pointer-events-none" aria-hidden="true">
        <svg className="w-full h-16 sm:h-24" viewBox="0 0 1440 110" preserveAspectRatio="none">
          <path
            d="M0,44 C280,8 520,76 820,38 C1100,4 1280,58 1440,34 L1440,110 L0,110 Z"
            fill="#DFF2DB"
          />
          <path
            d="M0,62 C260,86 580,24 910,58 C1160,84 1320,38 1440,56 L1440,110 L0,110 Z"
            fill="#8AD16E"
            fillOpacity="0.48"
          />
          <path
            d="M0,74 C240,94 560,38 900,68 C1160,92 1320,50 1440,66 L1440,110 L0,110 Z"
            fill="#2E8B57"
            fillOpacity="0.78"
          />
          <path
            d="M0,90 C320,68 680,108 1040,80 C1260,62 1360,86 1440,82 L1440,110 L0,110 Z"
            fill="#0F5E2E"
          />
        </svg>
      </div>

      <div className="bg-forest text-white py-8">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <a href="#top" className="inline-flex items-center group self-start">
              <BrandLogo variant="dark" size="sm" />
            </a>
            <p className="text-[0.76rem] text-mint/85 leading-relaxed">
              <strong className="font-semibold text-amberfrost">
                Aapki Fasal, Hamara Suraksha Saathi
              </strong>
              <span className="mx-2 text-mint/45" aria-hidden="true">
                ·
              </span>
              Samay Par Suchna, Surakshit Fasal
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-6 text-[0.8rem] font-medium text-mint/90"
            aria-label="Footer navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className="hover:text-amberfrost transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
