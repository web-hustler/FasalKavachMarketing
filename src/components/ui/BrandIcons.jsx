/**
 * FasalKavach brand icon set matching the design system's rounded 2px
 * forest-green line icon style inside soft pale-mint (#DFF2DB) badges.
 */

function IconBadge({ children, tone = 'mint', size = 'md', className = '' }) {
  const toneClass =
    tone === 'cream'
      ? 'bg-cream border border-amberfrost/45 text-forest'
      : tone === 'coral'
        ? 'bg-[#FDECEC] border border-coral/25 text-coral'
        : tone === 'dark'
          ? 'bg-white/12 border border-white/15 text-amberfrost'
          : 'bg-mint/75 border border-sage/20 text-forest';
  const dim = size === 'sm' ? 'w-7 h-7 rounded-lg' : 'w-9 h-9 rounded-xl';
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${dim} ${toneClass} ${className}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}

/** Mausam (Weather / Microclimate) */
export function MausamIcon({ tone = 'mint', size = 'md', iconClass = 'w-[18px] h-[18px]' }) {
  return (
    <IconBadge tone={tone} size={size}>
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3v1.5M18.36 5.64l-1.06 1.06M21 12h-1.5" stroke="#2E8B57" />
        <path d="M14.5 9.5a3.5 3.5 0 0 1 4.2 3.4" stroke="#2E8B57" />
        <path d="M6.5 19h10.2a3.3 3.3 0 0 0 .3-6.58A5 5 0 0 0 7.2 11.4 3.8 3.8 0 0 0 6.5 19z" />
      </svg>
    </IconBadge>
  );
}

/** Fasal Salah (Crop Advisory / Leaf) */
export function FasalSalahIcon({ tone = 'mint', size = 'md', iconClass = 'w-[18px] h-[18px]' }) {
  return (
    <IconBadge tone={tone} size={size}>
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    </IconBadge>
  );
}

/** Khatra (Warning / Risk Alert) */
export function KhatraIcon({ tone = 'coral', size = 'md', iconClass = 'w-[18px] h-[18px]' }) {
  return (
    <IconBadge tone={tone} size={size}>
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13.5" />
        <circle cx="12" cy="17" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    </IconBadge>
  );
}

/** Subah Report (Morning Verification Check) */
export function SubahReportIcon({ tone = 'mint', size = 'md', iconClass = 'w-[18px] h-[18px]' }) {
  return (
    <IconBadge tone={tone} size={size}>
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <path d="M8.5 12.2l2.4 2.4 4.8-5.1" />
      </svg>
    </IconBadge>
  );
}

/** Kisan (Farmers Group / Multi-Role Access) */
export function KisanIcon({ tone = 'mint', size = 'md', iconClass = 'w-[18px] h-[18px]' }) {
  return (
    <IconBadge tone={tone} size={size}>
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8.2" r="3" />
        <path d="M6.8 18.8c.7-3.2 2.7-4.8 5.2-4.8s4.5 1.6 5.2 4.8" />
        <circle cx="6.2" cy="10.2" r="2.1" stroke="#2E8B57" />
        <path d="M2.8 18.2c.4-2 1.6-3.1 3.2-3.4" stroke="#2E8B57" />
        <circle cx="17.8" cy="10.2" r="2.1" stroke="#2E8B57" />
        <path d="M21.2 18.2c-.4-2-1.6-3.1-3.2-3.4" stroke="#2E8B57" />
      </svg>
    </IconBadge>
  );
}

/** Sarpanch (Village Leader / Community) */
export function SarpanchIcon({ tone = 'mint', size = 'md', iconClass = 'w-[18px] h-[18px]' }) {
  return (
    <IconBadge tone={tone} size={size}>
      <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5.5 10.5h13" />
        <path d="M8.5 10.5a3.5 3.5 0 0 1 7 0" />
        <path d="M8.5 10.8a3.5 3.5 0 0 0 7 0" />
        <path d="M5.5 19.5c.8-3.3 3.4-5.2 6.5-5.2s5.7 1.9 6.5 5.2" />
      </svg>
    </IconBadge>
  );
}

/**
 * Curved green terraced field ribbon pattern from the brand identity sheet.
 */
export function TerracePattern({ className = 'w-full h-14' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,44 C260,78 520,12 820,44 C1090,72 1280,22 1440,38 L1440,90 L0,90 Z"
        fill="#DFF2DB"
        fillOpacity="0.9"
      />
      <path
        d="M0,56 C300,26 600,82 940,52 C1180,30 1320,58 1440,48 L1440,90 L0,90 Z"
        fill="#8AD16E"
        fillOpacity="0.34"
      />
      <path
        d="M0,66 C340,36 680,88 1060,58 C1260,42 1380,66 1440,60 L1440,90 L0,90 Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}
