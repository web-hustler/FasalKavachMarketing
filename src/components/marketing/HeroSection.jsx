import { useEffect, useRef, useState } from 'react';
import VillageBackdrop from './VillageBackdrop';
import { TerracePattern } from '../ui/BrandIcons';
import { CROP_STATES } from '../../data/marketingData';
import { useToast } from '../ui/Toast';

/**
 * Structured, above-the-fold Hero with illustrated North Indian winter village
 * backdrop, interactive crop pills updating the live 3D-floating phone mockup,
 * and 3 floating daylight badges that shift together from the pointer POV.
 */
export default function HeroSection({ onTogglePlay, onJumpToDemo }) {
  const [selectedCrop, setSelectedCrop] = useState('potato');
  const [swapTick, setSwapTick] = useState(0);
  const { showToast } = useToast();
  const stageRef = useRef(null);
  const badgeARef = useRef(null);
  const badgeBRef = useRef(null);
  const badgeCRef = useRef(null);

  const crop = CROP_STATES[selectedCrop];

  const handleSelectCrop = (key) => {
    setSelectedCrop(key);
    setSwapTick((n) => n + 1);
    showToast(CROP_STATES[key].toast);
  };

  // Drive the whole phone stage (phone + all 3 floating badges) smoothly from mouse POV
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    let prefersReduced = false;
    try {
      prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    } catch {
      // ignore
    }
    if (prefersReduced) return undefined;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;

    const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

    const onPointerMove = (e) => {
      const r = stage.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const rangeX = Math.max(window.innerWidth * 0.45, 280);
      const rangeY = Math.max(window.innerHeight * 0.45, 240);
      targetX = clamp((e.clientX - cx) / rangeX, -1, 1);
      targetY = clamp((e.clientY - cy) / rangeY, -1, 1);
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    const tick = () => {
      curX += (targetX - curX) * 0.08;
      curY += (targetY - curY) * 0.08;

      const rotY = (curX * 13).toFixed(2);
      const rotX = (-curY * 10).toFixed(2);
      const tx = (curX * 18).toFixed(2);
      const ty = (curY * 12).toFixed(2);
      stage.style.transform = `perspective(1200px) translate3d(${tx}px, ${ty}px, 0) rotateY(${rotY}deg) rotateX(${rotX}deg)`;

      if (badgeARef.current) {
        badgeARef.current.style.transform = `translate3d(${(curX * 16).toFixed(2)}px, ${(curY * 11).toFixed(2)}px, 42px)`;
      }
      if (badgeBRef.current) {
        badgeBRef.current.style.transform = `translate3d(${(curX * 22).toFixed(2)}px, ${(curY * 14).toFixed(2)}px, 56px)`;
      }
      if (badgeCRef.current) {
        badgeCRef.current.style.transform = `translate3d(${(curX * 12).toFixed(2)}px, ${(curY * 9).toFixed(2)}px, 34px)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
      stage.style.transform = '';
      if (badgeARef.current) badgeARef.current.style.transform = '';
      if (badgeBRef.current) badgeBRef.current.style.transform = '';
      if (badgeCRef.current) badgeCRef.current.style.transform = '';
    };
  }, []);

  return (
    <section
      id="top"
      className="hero-backdrop relative min-h-[calc(100svh-68px)] flex items-start lg:items-center pt-9 sm:pt-12 lg:pt-8 pb-24 sm:pb-28 lg:pb-24 overflow-x-clip"
    >
      <VillageBackdrop />

      <div className="relative z-10 w-full max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream/95 backdrop-blur-sm border border-amberfrost/55 text-forest text-xs font-semibold shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-coral shrink-0" />
              <span>Aapki Fasal, Hamara Suraksha Saathi · 4:00 PM IST</span>
            </div>

            <h1 className="font-display font-extrabold text-[2.1rem] sm:text-[2.75rem] xl:text-[3.15rem] leading-[1.1] tracking-[-0.025em] text-pine drop-shadow-[0_1px_12px_rgba(255,255,255,0.75)]">
              Warn Farmers Before the
              <br className="hidden sm:inline" />{' '}
              <span className="text-forest">Frost Hits.</span>
            </h1>

            <p className="text-[0.95rem] sm:text-[1rem] text-ink/80 leading-[1.68] max-w-[540px]">
              A pre-sunset hyperlocal microclimate early-warning PWA protecting{' '}
              <strong className="font-semibold text-forest">Potato, Mustard, and Wheat</strong> from
              Radiative Frost and Late Blight—with hyperlocal risk scoring, regional voice advisories
              (<strong className="font-semibold text-forest">Hindi, Bhojpuri, Maithili</strong>),
              and shared-phone support.
            </p>

            {/* Primary CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-0.5">
              <a
                href="#demo"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-forest text-white font-semibold text-[0.9rem] hover:bg-pine active:scale-[0.97] transition-all shadow-soft group"
              >
                <span>Explore Product Demo</span>
                <svg
                  className="w-4 h-4 text-white/85 transition-transform duration-200 group-hover:translate-y-0.5"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5.5 7.5L10 12l4.5-4.5" />
                </svg>
              </a>
            </div>

            {/* Interactive Crop Pills */}
            <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Winter crops">
              {Object.values(CROP_STATES).map((item) => {
                const isSelected = selectedCrop === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectCrop(item.key)}
                    className={`crop-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/[0.92] backdrop-blur-sm border border-forest/15 text-xs font-semibold text-ink/85 shadow-sm ${
                      isSelected ? 'is-selected' : 'hover:border-sage/45'
                    }`}
                  >
                    <span aria-hidden="true">{item.emoji}</span>
                    <span>
                      {item.label} (<span className="font-hindi">{item.hindi}</span>)
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Unified 3D POV Phone Mockup + 3 Floating Badges */}
          <div className="flex justify-center lg:justify-end items-center">
            <div
              ref={stageRef}
              className="relative w-full max-w-[420px] flex justify-center py-6 px-2 sm:px-6 will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Floating Badge 1 */}
              <div
                ref={badgeARef}
                className="hidden sm:block absolute top-0 left-0 z-20 will-change-transform"
              >
                <button
                  key={`alert-${swapTick}`}
                  type="button"
                  onClick={onJumpToDemo}
                  className="daylight-badge float-badge-a badge-pop flex px-3 py-1.5 rounded-full bg-white border border-forest/10 shadow-card items-center gap-2 whitespace-nowrap"
                >
                  <span className={`w-2 h-2 rounded-full shrink-0 ${crop.pillDot}`} />
                  <span className="text-[0.72rem] font-bold text-pine tabular-nums">
                    {crop.pillText}
                  </span>
                </button>
              </div>

              {/* Floating Badge 2 */}
              <div
                ref={badgeBRef}
                className="hidden sm:block absolute top-[57%] right-0 z-20 will-change-transform"
              >
                <button
                  type="button"
                  onClick={onJumpToDemo}
                  className="daylight-badge float-badge-b flex px-3 py-1.5 rounded-full bg-[#FFF7E6] border border-amberfrost/70 shadow-card items-center gap-2 whitespace-nowrap"
                >
                  <span className="w-2 h-2 rounded-full bg-sage shrink-0" />
                  <span className="text-[0.72rem] font-bold text-pine tabular-nums">
                    {crop.pillWindow}
                  </span>
                </button>
              </div>

              {/* Floating Badge 3 */}
              <div
                ref={badgeCRef}
                className="hidden sm:block absolute bottom-0 left-2 z-20 will-change-transform"
              >
                <button
                  type="button"
                  onClick={() =>
                    onTogglePlay('hero', undefined, {
                      audioUrl: '/audio/advisory-hi.mp3',
                      lang: 'hi-IN',
                      label: 'Hindi (हिंदी)',
                    })
                  }
                  className="daylight-badge float-badge-c flex px-3 py-1.5 rounded-full bg-[#EBF6E9] border border-sage/30 shadow-card items-center gap-1.5 whitespace-nowrap"
                >
                  <svg
                    className="w-3.5 h-3.5 text-forest shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a1 1 0 1 0-2 0 3 3 0 1 1-6 0 1 1 0 1 0-2 0 5 5 0 0 0 4 4.9V19H9a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-2v-3.1A5 5 0 0 0 17 11z" />
                  </svg>
                  <span className="text-[0.72rem] font-bold text-forest">Hindi Voice Ready</span>
                </button>
              </div>

              {/* Phone Shell */}
              <div className="hero-phone-float relative z-10 w-[276px] sm:w-[288px] rounded-[2.25rem] p-[6px] bg-pine shadow-phone">
                <div className="rounded-[1.85rem] bg-white overflow-hidden px-4 pt-2.5 pb-3.5">
                  <div className="flex justify-center mb-2.5">
                    <div className="w-16 h-2.5 rounded-full bg-pine" />
                  </div>

                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[0.7rem] font-semibold text-ink/55 tabular-nums">
                      4:00 PM IST
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#EBF6E9] text-forest text-[0.65rem] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-sage" />
                      Live Alert
                    </span>
                  </div>

                  <div
                    key={`card-${swapTick}`}
                    className={`phone-swap rounded-2xl border p-3 mb-2.5 ${crop.boxClass}`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.58rem] font-bold uppercase tracking-wider ${crop.riskClass}`}
                      >
                        {crop.riskText}
                      </span>
                      <span className="text-[0.66rem] font-medium text-ink/60">{crop.stage}</span>
                    </div>

                    <div className="flex items-baseline gap-2 mb-1.5">
                      <span
                        className={`font-display font-extrabold text-[1.85rem] leading-none tracking-tight tabular-nums ${crop.tempClass}`}
                      >
                        {crop.temp}
                      </span>
                      <span className="text-[0.7rem] font-semibold text-ink/65">{crop.time}</span>
                    </div>

                    <p className="text-[0.7rem] text-ink/70 leading-relaxed">{crop.desc}</p>
                  </div>

                  <div
                    key={`win-${swapTick}`}
                    className="phone-swap rounded-2xl bg-[#EBF6E9] p-3 mb-2.5"
                  >
                    <p className="text-[0.6rem] font-bold uppercase tracking-wider text-forest">
                      Safe Action Window
                    </p>
                    <p className="font-display font-bold text-[0.84rem] text-pine mt-0.5 tabular-nums">
                      {crop.winTitle}
                    </p>
                    <p className="text-[0.66rem] text-ink/60 mt-0.5">{crop.winSub}</p>
                  </div>

                  <button
                    type="button"
                    className="w-full py-2 px-4 rounded-xl bg-forest text-white font-semibold text-[0.8rem] flex items-center justify-center gap-2 select-none cursor-default"
                  >
                    <span className="inline-flex items-center gap-[2.5px] h-3.5" aria-hidden="true">
                      <span className="wave-bar" />
                      <span className="wave-bar" />
                      <span className="wave-bar" />
                      <span className="wave-bar" />
                    </span>
                    <span>
                      Listen · <span className="font-hindi">सुनें</span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Terraced Field Ribbon Pattern */}
      <div
        className="absolute inset-x-0 bottom-0 z-[5] leading-none pointer-events-none"
        aria-hidden="true"
      >
        <TerracePattern className="w-full h-11 sm:h-16" />
      </div>
    </section>
  );
}
