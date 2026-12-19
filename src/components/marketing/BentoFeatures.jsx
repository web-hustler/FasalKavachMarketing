import { useTilt3D } from '../../hooks/useTilt3D';
import {
  MausamIcon,
  KisanIcon,
  FasalSalahIcon,
  SubahReportIcon,
} from '../ui/BrandIcons';

function FeatureCard({ bgClass, icon, visual, title, children, footerLeft, footerRight, pillClass }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt3D({ maxTiltX: 5, maxTiltY: 7, lift: -3 });

  return (
    <article
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="tilt-card rounded-3xl border border-forest/10 p-5 shadow-card"
    >
      <div className="tilt-inner">
        <div
          className={`rounded-2xl h-[104px] flex items-center justify-center p-3 mb-4 overflow-hidden ${bgClass}`}
        >
          {visual}
        </div>
        <div className="flex items-center gap-2.5">
          {icon}
          <h3 className="font-display font-bold text-[1.01rem] text-pine leading-snug">{title}</h3>
        </div>
        <p className="mt-2.5 text-[0.83rem] text-ink/65 leading-relaxed">{children}</p>
        <div className="mt-auto pt-5">
          <div className="pt-3.5 border-t border-forest/[0.08] flex items-center justify-between gap-2 text-[0.72rem]">
            <span className="font-medium text-ink/55">{footerLeft}</span>
            <span className={`px-2.5 py-0.5 rounded-full font-semibold ${pillClass}`}>
              {footerRight}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

/**
 * 4-card specular-glare 3D-tilt Bento row with custom inline SVGs.
 */
export default function BentoFeatures() {
  return (
    <section id="features" className="bg-white py-20 sm:py-24 relative z-10">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-mint text-forest text-[0.7rem] font-bold uppercase tracking-[0.12em]">
            WHY FASALKAVACH WORKS
          </span>
          <h2 className="mt-3.5 font-display font-extrabold text-3xl sm:text-[2.25rem] lg:whitespace-nowrap text-pine tracking-tight leading-tight">
            Built for Small Farmers &amp; Rural Reality
          </h2>
          <p className="mt-2.5 text-[0.95rem] text-ink/60 max-w-2xl mx-auto">
            Simple technology solving real winter frost challenges—no guesswork, no complex reading.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <FeatureCard
            bgClass="bg-mint/70"
            icon={<MausamIcon size="sm" />}
            title="Village-Level Accuracy"
            footerLeft="Microclimate"
            footerRight="Village Level"
            pillClass="bg-mint/80 text-forest"
            visual={
              <svg
                className="w-full h-full"
                viewBox="0 0 210 78"
                fill="none"
                role="img"
                aria-label="Δ_local -1.5° village offset curve"
              >
                <path
                  d="M12 60 C55 48, 92 26, 134 38 C162 46, 180 34, 198 20"
                  stroke="#0F5E2E"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M12 64 C55 56, 92 38, 134 50 C162 56, 180 44, 198 32"
                  stroke="#2E8B57"
                  strokeOpacity="0.7"
                  strokeWidth="1.8"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
                <circle cx="134" cy="38" r="4.5" fill="#E8503E" stroke="#FFFFFF" strokeWidth="1.8" />
                <rect
                  x="132"
                  y="6"
                  width="70"
                  height="19"
                  rx="9.5"
                  fill="#FFFFFF"
                  stroke="#0F5E2E"
                  strokeOpacity="0.12"
                />
                <text
                  x="167"
                  y="18.5"
                  textAnchor="middle"
                  fill="#0A361C"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  Δ_local -1.5°
                </text>
              </svg>
            }
          >
            City weather apps miss frost. We adjust forecasts for low-lying fields where freezing
            air actually settles.
          </FeatureCard>

          <FeatureCard
            bgClass="bg-cream"
            icon={<KisanIcon tone="cream" size="sm" />}
            title="One Phone, Many Farmers"
            footerLeft="Accessibility"
            footerRight="Shared Phone"
            pillClass="bg-cream text-[#9A6208] border border-amberfrost/35"
            visual={
              <svg
                className="w-full h-full"
                viewBox="0 0 210 78"
                fill="none"
                role="img"
                aria-label="3 access roles"
              >
                <circle cx="58" cy="28" r="8" fill="#5D9E6C" />
                <path d="M43 56c1.5-10 6.5-15 15-15s13.5 5 15 15" fill="#7FB58A" />
                <circle cx="152" cy="28" r="8" fill="#F9C74F" />
                <path d="M137 56c1.5-10 6.5-15 15-15s13.5 5 15 15" fill="#F9D571" />
                <circle cx="105" cy="22" r="9.5" fill="#0F5E2E" />
                <path d="M85 58c2-12 8.5-19 20-19s18 7 20 19" fill="#0F5E2E" />
                <rect
                  x="65"
                  y="49"
                  width="80"
                  height="19"
                  rx="9.5"
                  fill="#FFFFFF"
                  stroke="#0F5E2E"
                  strokeOpacity="0.14"
                />
                <text
                  x="105"
                  y="61.5"
                  textAnchor="middle"
                  fill="#0A361C"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  3 Access Roles
                </text>
              </svg>
            }
          >
            Built for shared phones: works for a single farmer, multiple family plots, or an entire
            village via the Sarpanch.
          </FeatureCard>

          <FeatureCard
            bgClass="bg-mint/70"
            icon={<FasalSalahIcon size="sm" />}
            title="Listen in Your Own Language"
            footerLeft="Local Dialects"
            footerRight="Voice Alerts"
            pillClass="bg-mint/80 text-forest"
            visual={
              <svg
                className="w-full h-full"
                viewBox="0 0 210 78"
                fill="none"
                role="img"
                aria-label="Amazon Polly Hindi voice waveform"
              >
                <circle cx="52" cy="39" r="20" fill="#0F5E2E" />
                <rect x="47.5" y="27" width="9" height="15" rx="4.5" fill="#FEC84B" />
                <path
                  d="M43 38a9 9 0 0 0 18 0M52 47v5M47 52h10"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {[
                  [88, 33, 12, '#0F5E2E'],
                  [98, 26, 26, '#2E8B57'],
                  [108, 16, 46, '#0F5E2E'],
                  [118, 24, 30, '#2E8B57'],
                  [128, 12, 54, '#0F5E2E'],
                  [138, 21, 36, '#2E8B57'],
                  [148, 18, 42, '#FEC84B'],
                  [158, 28, 22, '#0F5E2E'],
                  [168, 34, 10, '#2E8B57'],
                ].map(([x, y, h, fill]) => (
                  <rect
                    key={x}
                    className="polly-bar"
                    x={x}
                    y={y}
                    width="4.5"
                    height={h}
                    rx="2.25"
                    fill={fill}
                  />
                ))}
              </svg>
            }
          >
            No reading required. Clear voice alerts in{' '}
            <strong className="text-forest font-semibold">Hindi, Bhojpuri, and Maithili</strong>{' '}
            so every farmer can act fast.
          </FeatureCard>

          <FeatureCard
            bgClass="bg-[#FDECEC]"
            icon={<SubahReportIcon tone="coral" size="sm" />}
            title="Gets Smarter Every Morning"
            footerLeft="7:00 AM Check"
            footerRight="Self-Learning"
            pillClass="bg-[#FDECEC] text-[#C93B2B]"
            visual={
              <svg
                className="w-full h-full"
                viewBox="0 0 210 78"
                fill="none"
                role="img"
                aria-label="7:00 AM ground-truth calibration loop"
              >
                <rect
                  x="18"
                  y="29"
                  width="54"
                  height="20"
                  rx="10"
                  fill="#FFFFFF"
                  stroke="#E8503E"
                  strokeOpacity="0.22"
                />
                <text
                  x="45"
                  y="42"
                  textAnchor="middle"
                  fill="#C93B2B"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="Inter, sans-serif"
                >
                  7:00 AM
                </text>
                <circle
                  cx="122"
                  cy="39"
                  r="24"
                  stroke="#E8503E"
                  strokeWidth="3"
                  strokeOpacity="0.22"
                />
                <path
                  d="M122 15 A24 24 0 1 1 99.5 47"
                  stroke="#E8503E"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="122" cy="39" r="14" fill="#FFF7E6" />
                <path
                  d="M116 39.5l4 4 8.5-9"
                  stroke="#0F5E2E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            }
          >
            One tap at 7:00 AM records whether frost hit or crops stayed safe, making
            tomorrow&rsquo;s warning even more accurate.
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}
