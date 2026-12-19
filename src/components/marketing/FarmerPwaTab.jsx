import { useRef, useState } from 'react';
import { CHECKLIST_ITEMS } from '../../data/marketingData';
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
  const [checked, setChecked] = useState({});
  const badgeRef = useRef(null);
  const { showToast } = useToast();

  const doneCount = CHECKLIST_ITEMS.filter((item) => checked[item.id]).length;
  const allDone = doneCount === CHECKLIST_ITEMS.length;
  const pct = Math.round((doneCount / CHECKLIST_ITEMS.length) * 100);

  const toggleItem = (id) => {
    setChecked((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const nextCount = CHECKLIST_ITEMS.filter((item) => next[item.id]).length;
      if (nextCount === CHECKLIST_ITEMS.length) {
        window.setTimeout(() => burstParticles(badgeRef.current), 20);
        showToast('Plot #104 checklist complete: 4 / 4 Ready ✓');
      }
      return next;
    });
  };

  const whatsappUrl =
    'https://wa.me/?text=FasalKavach%20Frost%20Alert%20(%E0%A4%AA%E0%A4%BE%E0%A4%B2%E0%A4%BE%20%E0%A4%9A%E0%A5%87%E0%A4%A4%E0%A4%BE%E0%A4%B5%E0%A4%A8%E0%A5%80)%3A%20Kanke%20Cluster%20Plot%20%23104%20(Potato)%20may%20drop%20to%202.1%C2%B0C%20around%202%3A30%20AM%20IST.%20Safe%20Action%20Window%3A%20Light%20irrigation%204%3A30%20PM%20%E2%80%93%206%3A45%20PM%20%26%20hold%20sprays.';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
      {/* Critical Frost Alert Card */}
      <div
        className={`lg:col-span-6 rounded-[1.5rem] bg-[#FFF7F6] border border-coral/30 p-6 flex flex-col justify-between gap-5 ${
          flashAlert ? 'card-flash' : ''
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-coral text-white text-[0.65rem] font-bold uppercase tracking-wider">
              Critical Frost
            </span>
            <span className="text-[0.75rem] font-medium text-ink/55">
              Kanke Cluster • Plot #104
            </span>
          </div>

          <p className="mt-4 font-display font-extrabold text-[2.65rem] leading-none text-coral tracking-tight tabular-nums">
            2.1°C
          </p>
          <p className="mt-2.5 text-[0.86rem] text-ink/70 leading-relaxed">
            Radiative frost risk peaked around <strong className="text-pine">2:30 AM IST</strong> •
            Mild Late Blight humidity watch.
          </p>

          <div className="mt-4 rounded-xl bg-[#E4F4E1] p-3.5">
            <p className="text-[0.64rem] font-bold uppercase tracking-wider text-forest">
              Safe Action / Spray Window
            </p>
            <p className="font-display font-bold text-[0.86rem] text-pine mt-0.5 tabular-nums">
              Irrigate: 4:30 PM – 6:45 PM • Hold Sprays
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            aria-pressed={playingId === 'pwa'}
            onClick={() => onTogglePlay('pwa')}
            className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-forest text-white font-semibold text-[0.84rem] hover:bg-pine active:scale-[0.97] transition-all ${
              playingId === 'pwa' ? 'is-speaking' : ''
            }`}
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

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl bg-[#EDF7EB] text-forest border border-sage/30 font-semibold text-[0.84rem] hover:bg-sage hover:text-white active:scale-[0.97] transition-all"
          >
            Share on WhatsApp
          </a>
        </div>
      </div>

      {/* Interactive 4-Item Preparedness Checklist */}
      <div className="lg:col-span-6 rounded-[1.5rem] bg-[#F5FAF4] border border-sage/20 p-6 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display font-bold text-[1.08rem] text-pine">
              Preparedness Checklist
            </h3>
            <p className="text-[0.76rem] text-ink/55 mt-0.5">
              Tick off steps completed before sunset.
            </p>
          </div>
          <span
            ref={badgeRef}
            key={allDone ? 'ready' : 'progress'}
            className={`inline-flex items-center px-3 py-1 rounded-full text-[0.72rem] font-bold whitespace-nowrap tabular-nums transition-all ${
              allDone ? 'bg-forest text-white badge-pop' : 'bg-[#EBF6E9] text-forest'
            }`}
          >
            {allDone ? '4 / 4 Ready ✓' : `${doneCount} / ${CHECKLIST_ITEMS.length} Done`}
          </span>
        </div>

        <div className="mt-3 mb-4 h-1 rounded-full bg-forest/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-forest transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="space-y-2.5 flex-1">
          {CHECKLIST_ITEMS.map((item) => {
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
                <span className="check-label text-[0.82rem] text-ink/80 leading-snug">
                  <strong className="font-semibold text-pine">{item.lead}</strong>
                  {item.rest}
                </span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );
}
