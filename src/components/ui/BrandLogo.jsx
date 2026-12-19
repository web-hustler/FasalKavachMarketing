/**
 * Official FasalKavach (फसलकवच) brand shield emblem & wordmark lockup.
 * Matches the brand identity sheet with both light (full-color) and
 * dark (monochrome white) variations plus an app-icon tile.
 */
export function BrandShield({ variant = 'light', className = 'w-9 h-9' }) {
  if (variant === 'dark') {
    return (
      <svg className={className} viewBox="0 0 64 68" fill="none" aria-hidden="true">
        {/* Shield outline */}
        <path
          d="M32 4.5L9 13.5v19.2c0 14.5 9.2 25.4 23 30.8 13.8-5.4 23-16.3 23-30.8V13.5L32 4.5z"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinejoin="round"
        />
        {/* Sprout stem & leaves */}
        <path
          d="M32 34.5V22.5"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M31.5 27.5c-4.8-.6-8.6-3.7-9.6-8.2 4.7-.5 8.8 2 10.2 6.8"
          fill="#FFFFFF"
        />
        <path
          d="M32.5 25c4.6-1 8.9-4.5 10.2-9.5-5.1-.4-9.5 2.5-10.7 7.8"
          fill="#FFFFFF"
        />
        {/* Rolling field bands cut out on dark surface */}
        <path
          d="M11.5 38.5c6.5-2.8 13.5-3.3 20.5-1.5 6.8-2.6 13.9-2.8 20.5-.5"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M14.2 45.8c7.2-4.6 16.5-6.6 26.2-5.4 4.2.5 8 1.5 11.4 2.9"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M19.2 52.8c6.2-4.8 14.8-7.4 24.4-7.2"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M25.8 58.6c4.2-3.4 9.5-5.6 15.2-6.4"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 64 68" fill="none" aria-hidden="true">
      <defs>
        <clipPath id="fk-shield-inner">
          <path d="M32 7.5L12.2 15.3v17.2c0 12.6 7.8 22.1 19.8 27 12-4.9 19.8-14.4 19.8-27V15.3L32 7.5z" />
        </clipPath>
      </defs>

      {/* Clean white interior */}
      <path
        d="M32 6L10.5 14.4v18.2c0 13.6 8.6 23.8 21.5 29 12.9-5.2 21.5-15.4 21.5-29V14.4L32 6z"
        fill="#FFFFFF"
      />

      {/* Clipped rolling crop field bands + golden hill */}
      <g clipPath="url(#fk-shield-inner)">
        {/* Golden sunlight / mustard hill on right */}
        <path d="M29 36c7-7 17.5-7.8 26-2.5V54H27l2-18z" fill="#FEC84B" />
        {/* Deep forest hill on left */}
        <path d="M8 36c7.5-3.2 16-2.6 24.5 1.8V62H8V36z" fill="#0F5E2E" />
        {/* Lush sweeping foreground crop rows */}
        <path
          d="M8 46.5c9.8-7.4 22.5-10.2 38-7.6 3.6.6 6.8 1.5 9.8 2.7V64H8V46.5z"
          fill="#65B449"
        />
        {/* Furrow curves */}
        <path
          d="M9.5 48.2c9.5-6.6 21.5-9.1 36.2-6.8"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M12.5 55.2c8.8-6.4 20.4-9.2 34.4-7.6"
          stroke="#0F5E2E"
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d="M12.5 53.5c8.8-6.4 20.4-9.2 34.4-7.6"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M17.5 60.8c7.4-5.2 17-7.7 28.4-6.9"
          stroke="#2E8B57"
          strokeWidth="6.4"
          strokeLinecap="round"
        />
        <path
          d="M17.5 58.6c7.4-5.2 17-7.7 28.4-6.9"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </g>

      {/* Two-leaf fresh sprout */}
      <path d="M32 34.8V23" stroke="#0F5E2E" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M31.6 27.6c-4.9-.5-8.7-3.6-9.6-8.2 4.8-.6 8.9 2.1 10.2 6.8"
        fill="#65B449"
      />
      <path
        d="M32.4 25.2c4.7-1 9-4.5 10.3-9.6-5.2-.4-9.6 2.5-10.8 7.9"
        fill="#2E8B57"
      />
      <path
        d="M25.5 21.8c2.2 1.2 4.1 2.7 5.6 4.4M39 18.2c-2.6 1.6-4.7 3.7-6.1 6"
        stroke="#DFF2DB"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Crisp deep forest shield frame */}
      <path
        d="M32 4.8L9.2 13.6v19c0 14.3 9.1 25.1 22.8 30.5 13.7-5.4 22.8-16.2 22.8-30.5v-19L32 4.8z"
        stroke="#0F5E2E"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Full FasalKavach logo lockup (shield + Poppins wordmark + ruled Devanagari sub-mark).
 */
export default function BrandLogo({ variant = 'light', size = 'md' }) {
  const isDark = variant === 'dark';
  const shieldSize = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10';
  const titleSize =
    size === 'sm' ? 'text-[1.02rem]' : size === 'lg' ? 'text-[1.35rem]' : 'text-[1.12rem]';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0">
      <BrandShield
        variant={variant}
        className={`${shieldSize} shrink-0 transition-transform duration-200 group-hover:scale-105`}
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[-0.02em] ${titleSize} ${
            isDark ? 'text-white' : 'text-pine'
          }`}
        >
          FasalKavach
        </span>
        <span className="inline-flex items-center gap-1.5 mt-1">
          <span
            aria-hidden="true"
            className={`h-[1.5px] w-3 rounded-full ${isDark ? 'bg-mint/70' : 'bg-forest/45'}`}
          />
          <span
            className={`font-hindi text-[0.66rem] font-semibold tracking-wide ${
              isDark ? 'text-mint' : 'text-forest'
            }`}
          >
            फसलकवच
          </span>
          <span
            aria-hidden="true"
            className={`h-[1.5px] flex-1 min-w-[14px] rounded-full ${
              isDark ? 'bg-mint/70' : 'bg-forest/45'
            }`}
          />
        </span>
      </span>
    </span>
  );
}
