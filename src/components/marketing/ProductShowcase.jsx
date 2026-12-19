import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import FarmerPwaTab from './FarmerPwaTab';
import FasalSalahChatTab from './FasalSalahChatTab';
import SarpanchDashboardTab from './SarpanchDashboardTab';

const TABS = [
  { id: 'farmer', label: '1. Farmer PWA' },
  { id: 'chat', label: '2. Fasal Salah Chat' },
  { id: 'sarpanch', label: '3. Sarpanch Dashboard' },
];

function TabIcon({ id, selected }) {
  const stroke = selected ? '#FEC84B' : '#2E8B57';
  if (id === 'farmer') {
    return (
      <svg className="hidden sm:inline-block w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v1.5M18.36 5.64l-1.06 1.06M21 12h-1.5" />
        <path d="M6.5 19h10.2a3.3 3.3 0 0 0 .3-6.58A5 5 0 0 0 7.2 11.4 3.8 3.8 0 0 0 6.5 19z" />
      </svg>
    );
  }
  if (id === 'chat') {
    return (
      <svg className="hidden sm:inline-block w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    );
  }
  return (
    <svg className="hidden sm:inline-block w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5.5 10.5h13" />
      <path d="M8.5 10.5a3.5 3.5 0 0 1 7 0" />
      <path d="M5.5 19.5c.8-3.3 3.4-5.2 6.5-5.2s5.7 1.9 6.5 5.2" />
    </svg>
  );
}

export default function ProductShowcase({
  activeTab,
  onTabChange,
  playingId,
  onTogglePlay,
  flashAlert,
}) {
  const [sarpanchVisits, setSarpanchVisits] = useState(0);
  const tablistRef = useRef(null);
  const btnRefs = useRef({});
  const sliderRef = useRef(null);

  const updateSlider = () => {
    const parent = tablistRef.current;
    const btn = btnRefs.current[activeTab];
    const slider = sliderRef.current;
    if (!parent || !btn || !slider) return;
    const pRect = parent.getBoundingClientRect();
    const bRect = btn.getBoundingClientRect();
    slider.style.width = `${bRect.width}px`;
    slider.style.transform = `translateX(${bRect.left - pRect.left - 4}px)`;
  };

  useLayoutEffect(() => {
    updateSlider();
    if (activeTab === 'sarpanch') {
      setSarpanchVisits((n) => n + 1);
    }
  }, [activeTab]);

  useEffect(() => {
    window.addEventListener('resize', updateSlider, { passive: true });
    return () => window.removeEventListener('resize', updateSlider);
  });

  return (
    <section
      id="demo"
      className="showcase-bg py-20 sm:py-24 border-y border-forest/[0.08] relative z-10"
    >
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-cream border border-amberfrost/45 text-forest text-[0.7rem] font-bold uppercase tracking-[0.12em]">
            Interactive Product Showcase
          </span>
          <h2 className="mt-3.5 font-display font-extrabold text-3xl sm:text-[2.3rem] text-pine tracking-tight leading-tight">
            Try FasalKavach Live
          </h2>
          <p className="mt-2.5 text-[0.95rem] text-ink/60">
            Explore the Farmer PWA checklist, chat with Fasal Salah, or copy a village notice from
            the Sarpanch Dashboard.
          </p>
        </div>

        {/* Sliding Pill Tabs */}
        <div className="flex justify-center mb-9 overflow-x-auto pb-1">
          <div
            ref={tablistRef}
            role="tablist"
            aria-label="Product demo views"
            className="relative inline-flex p-1 rounded-full bg-white border border-forest/[0.12]"
          >
            <div
              ref={sliderRef}
              aria-hidden="true"
              className="absolute top-1 bottom-1 left-1 rounded-full bg-forest transition-[transform,width] duration-[280ms] ease-out pointer-events-none z-[1]"
            />
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    btnRefs.current[tab.id] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative z-[2] inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-2 rounded-full text-[0.78rem] sm:text-[0.83rem] font-semibold whitespace-nowrap transition-colors ${
                    selected ? 'text-white' : 'text-ink/70 hover:text-forest'
                  }`}
                >
                  <TabIcon id={tab.id} selected={selected} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Framed Showcase Panel */}
        <div className="max-w-[940px] mx-auto rounded-[2rem] bg-white border border-forest/10 ring-1 ring-cream shadow-card p-5 sm:p-8">
          <div key={activeTab} className="tab-panel-active">
            {activeTab === 'farmer' && (
              <FarmerPwaTab
                playingId={playingId}
                onTogglePlay={onTogglePlay}
                flashAlert={flashAlert}
              />
            )}
            {activeTab === 'chat' && <FasalSalahChatTab />}
            {activeTab === 'sarpanch' && <SarpanchDashboardTab visitKey={sarpanchVisits} />}
          </div>
        </div>
      </div>
    </section>
  );
}
