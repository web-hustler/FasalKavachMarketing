import { useRef, useState } from 'react';
import { FARMER_PWA_LANGUAGES } from '../../data/marketingData';
import { useToast } from '../ui/Toast';

function burstParticles(anchor) {
  if (!anchor) return;
  try {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  } catch {
    // ignore
  }
  const rect = anchor.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = ['#0F5E2E', '#2E8B57', '#FEC84B', '#DFF2DB'];

  for (let i = 0; i < 14; i += 1) {
    const dot = document.createElement('span');
    dot.className = 'confetti-dot';
    dot.style.left = `${cx}px`;
    dot.style.top = `${cy}px`;
    dot.style.backgroundColor = colors[i % colors.length];
    document.body.appendChild(dot);

    const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.35;
    const dist = 36 + Math.random() * 38;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist - 14;

    window.requestAnimationFrame(() => {
      dot.style.transition = 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 560ms ease';
      dot.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(0.4)`;
      dot.style.opacity = '0';
      window.setTimeout(() => dot.remove(), 600);
    });
  }
}

export default function FarmerPwaTab({ playingId, onTogglePlay, flashAlert }) {
  const [langCode, setLangCode] = useState('en');
  const [checked, setChecked] = useState({});
  const badgeRef = useRef(null);
  const { showToast } = useToast();

  const locale = FARMER_PWA_LANGUAGES.find((l) => l.code === langCode) || FARMER_PWA_LANGUAGES[0];
  const playKey = `pwa-${locale.code}`;
  const isPlaying = playingId === playKey;

  const doneCount = locale.checklist.filter((item) => checked[item.id]).length;
  const allDone = doneCount === locale.checklist.length;
  const pct = Math.round((doneCount / locale.checklist.length) * 100);

  const handleLanguageChange = (nextLocale) => {
    if (nextLocale.code === langCode) return;
    // Stop active audio cleanly when switching languages
    if (playingId && playingId.startsWith('pwa-')) {
      onTogglePlay(playingId);
    }
    setLangCode(nextLocale.code);
    showToast(`Switched preview to ${nextLocale.toastLabel}`);
  };

  const handlePlayVoice = () => {
    onTogglePlay(playKey, locale.voiceText, {
      audioUrl: locale.audioUrl,
      lang: locale.speechLang,
      label: locale.toastLabel,
      note: locale.voiceHint,
    });
  };

  const toggleItem = (id) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const nextCount = locale.checklist.filter((item) => next[item.id]).length;
      if (nextCount === locale.checklist.length) {
        window.setTimeout(() => burstParticles(badgeRef.current), 20);
        showToast(locale.readyToast);
      }
      return next;
    });
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(locale.whatsappText)}`;

  return (
    <div className="space-y-4">
      {/* 4-Language Switcher Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-3 border-b border-forest/[0.08]">
        <div className="inline-flex items-center gap-2 text-[0.74rem] font-semibold text-ink/60">
          <span className="w-6 h-6 rounded-lg bg-mint/80 border border-sage/20 text-forest inline-flex items-center justify-center shrink-0">
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8" />
              <path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
            </svg>
          </span>
          <span>Preview alert &amp; voice note in 4 languages</span>
        </div>

        <div
          role="group"
          aria-label="Choose demo language"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FARMER_PWA_LANGUAGES.map((item) => {
            const active = item.code === langCode;
            return (
              <button
                key={item.code}
                type="button"
                aria-pressed={active}
                onClick={() => handleLanguageChange(item)}
                className={`px-3 py-1.5 rounded-full text-[0.75rem] font-semibold border transition-all active:scale-[0.96] ${
                  active
                    ? 'bg-forest text-white border-forest shadow-sm'
                    : 'bg-frostbg text-ink/75 border-forest/15 hover:border-sage/45 hover:text-forest'
                } ${item.fontClass}`}
              >
                {item.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Demo Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Critical Frost Alert Card */}
        <div
          key={`alert-${locale.code}`}
          className={`phone-swap lg:col-span-6 rounded-[1.5rem] bg-[#FFF7F6] border border-coral/30 p-6 flex flex-col justify-between gap-4 ${
            flashAlert ? 'card-flash' : ''
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full bg-coral text-white text-[0.65rem] font-bold uppercase tracking-wider ${locale.fontClass}`}
              >
                {locale.badge}
              </span>
              <span className={`text-[0.75rem] font-medium text-ink/55 ${locale.fontClass}`}>
                {locale.location}
              </span>
            </div>

            <p className="mt-4 font-display font-extrabold text-[2.65rem] leading-none text-coral tracking-tight tabular-nums">
              2.1°C
            </p>
            <p className={`mt-2.5 text-[0.86rem] text-ink/70 leading-relaxed ${locale.fontClass}`}>
              {locale.summaryBefore}
              <strong className="text-pine">{locale.summaryTime}</strong>
              {locale.summaryAfter}
            </p>

            <div className="mt-3.5 rounded-xl bg-[#E4F4E1] p-3.5">
              <p
                className={`text-[0.64rem] font-bold uppercase tracking-wider text-forest ${locale.fontClass}`}
              >
                {locale.windowLabel}
              </p>
              <p
                className={`font-display font-bold text-[0.86rem] text-pine mt-0.5 tabular-nums ${locale.fontClass}`}
              >
                {locale.windowValue}
              </p>
            </div>

            {/* Short Voice Message Preview Bubble */}
            <div
              className={`mt-3 rounded-xl border p-3 transition-colors ${
                isPlaying
                  ? 'bg-mint/70 border-sage/45'
                  : 'bg-white/90 border-forest/[0.12]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <button
                  type="button"
                  onClick={handlePlayVoice}
                  aria-label={isPlaying ? locale.stopLabel : locale.listenLabel}
                  className="inline-flex items-center gap-2 text-left group min-w-0"
                >
                  <span
                    className={`w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 ${
                      isPlaying ? 'bg-pine text-amberfrost' : 'bg-forest text-white'
                    }`}
                  >
                    {isPlaying ? (
                      <svg className="w-3 h-3" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                        <rect x="2" y="2" width="3" height="8" rx="0.8" />
                        <rect x="7" y="2" width="3" height="8" rx="0.8" />
                      </svg>
                    ) : (
                      <svg className="w-3 h-3 ml-0.5" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                        <path d="M2.5 1.8l7.5 4.2-7.5 4.2V1.8z" />
                      </svg>
                    )}
                  </span>
                  <span className={`text-[0.71rem] font-bold text-forest truncate ${locale.fontClass}`}>
                    {locale.voiceTag}
                  </span>
                </button>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`inline-flex items-center gap-[2px] h-3.5 text-sage ${
                      isPlaying ? 'is-speaking' : ''
                    }`}
                    aria-hidden="true"
                  >
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                  </span>
                  <span className="text-[0.66rem] font-semibold text-ink/50 tabular-nums">
                    {locale.voiceDuration}
                  </span>
                </div>
              </div>
              <p className={`text-[0.75rem] text-ink/70 leading-relaxed italic ${locale.fontClass}`}>
                &ldquo;{locale.voiceText}&rdquo;
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              aria-pressed={isPlaying}
              onClick={handlePlayVoice}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-forest text-white font-semibold text-[0.84rem] hover:bg-pine active:scale-[0.97] transition-all ${
                isPlaying ? 'is-speaking' : ''
              } ${locale.fontClass}`}
            >
              <span className="inline-flex items-center gap-[2.5px] h-3.5" aria-hidden="true">
                <span className="wave-bar" />
                <span className="wave-bar" />
                <span className="wave-bar" />
                <span className="wave-bar" />
              </span>
              <span>{isPlaying ? locale.stopLabel : locale.listenLabel}</span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#EDF7EB] text-forest border border-sage/30 font-semibold text-[0.84rem] hover:bg-sage hover:text-white active:scale-[0.97] transition-all ${locale.fontClass}`}
            >
              {locale.whatsappLabel}
            </a>
          </div>
        </div>

        {/* Interactive 4-Item Preparedness Checklist */}
        <div
          key={`list-${locale.code}`}
          className="phone-swap lg:col-span-6 rounded-[1.5rem] bg-[#F5FAF4] border border-sage/20 p-6 flex flex-col"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className={`font-display font-bold text-[1.08rem] text-pine ${locale.fontClass}`}>
                {locale.checklistTitle}
              </h3>
              <p className={`text-[0.76rem] text-ink/55 mt-0.5 ${locale.fontClass}`}>
                {locale.checklistSub}
              </p>
            </div>
            <span
              ref={badgeRef}
              key={allDone ? 'ready' : 'progress'}
              className={`inline-flex items-center px-3 py-1 rounded-full text-[0.72rem] font-bold whitespace-nowrap tabular-nums transition-all ${
                allDone ? 'bg-forest text-white badge-pop' : 'bg-[#EBF6E9] text-forest'
              } ${locale.fontClass}`}
            >
              {allDone ? locale.readyText : `${doneCount} / ${locale.checklist.length} ${locale.doneSuffix}`}
            </span>
          </div>

          <div className="mt-3 mb-4 h-1 rounded-full bg-forest/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-forest transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="space-y-2.5 flex-1">
            {locale.checklist.map((item) => {
              const isChecked = Boolean(checked[item.id]);
              return (
                <label
                  key={item.id}
                  className={`check-row flex items-center gap-3 p-3.5 rounded-xl bg-white border border-forest/[0.12] cursor-pointer hover:border-sage/40 ${
                    isChecked ? 'checked' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleItem(item.id)}
                    className="sr-only"
                  />
                  <span className="custom-check" aria-hidden="true">
                    <svg viewBox="0 0 16 16" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8.5l3.2 3.2L13 4.8" />
                    </svg>
                  </span>
                  <span className={`check-label text-[0.82rem] text-ink/80 leading-snug ${locale.fontClass}`}>
                    <strong className="font-semibold text-pine">{item.lead}</strong>
                    {item.rest}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
