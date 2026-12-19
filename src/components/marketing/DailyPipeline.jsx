import { useEffect, useState } from 'react';
import { PIPELINE_STEPS } from '../../data/marketingData';
import {
  MausamIcon,
  KhatraIcon,
  FasalSalahIcon,
  SubahReportIcon,
} from '../ui/BrandIcons';
import { useTilt3D } from '../../hooks/useTilt3D';

const STEP_ICONS = [
  () => <MausamIcon size="sm" />,
  () => <KhatraIcon tone="cream" size="sm" />,
  () => <FasalSalahIcon tone="cream" size="sm" />,
  () => <SubahReportIcon tone="coral" size="sm" />,
];

function PipelineCard({ step, icon, active, onFocus, onPause, onResume }) {
  const { ref, onPointerMove, onPointerLeave } = useTilt3D({ maxTiltX: 3.5, maxTiltY: 4.5, lift: -2 });

  return (
    <article
      ref={ref}
      onClick={onFocus}
      onPointerMove={onPointerMove}
      onPointerEnter={onPause}
      onPointerLeave={() => {
        onPointerLeave();
        onResume();
      }}
      className={`pipeline-card tilt-card rounded-3xl border border-forest/10 p-6 shadow-card ${
        active ? 'is-step-active !bg-cream/55' : 'bg-white'
      }`}
    >
      <div className="tilt-inner">
        <div className="flex items-center justify-between gap-2 mb-4">
          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[0.68rem] font-bold ${step.badgeClass}`}
          >
            {step.badge}
          </span>
          {icon}
        </div>
        <h3 className="font-display font-bold text-[1.02rem] text-pine">{step.title}</h3>
        <p className="mt-2 text-[0.82rem] text-ink/65 leading-relaxed">{step.desc}</p>
      </div>
    </article>
  );
}

export default function DailyPipeline() {
  const [activeIdx, setActiveIdx] = useState(2);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    try {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    } catch {
      // ignore
    }
    const id = window.setInterval(() => {
      if (!paused) {
        setActiveIdx((i) => (i + 1) % PIPELINE_STEPS.length);
      }
    }, 1250);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section id="pipeline" className="bg-white py-20 sm:py-24 relative z-10">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-cream border border-amberfrost/45 text-[#9A6208] text-[0.7rem] font-bold uppercase tracking-[0.12em]">
            HOW IT WORKS
          </span>
          <h2 className="mt-3.5 font-display font-extrabold text-3xl sm:text-[2.3rem] text-pine tracking-tight leading-tight">
            How FasalKavach Protects Your Crop Every Day
          </h2>
          <p className="mt-2.5 text-[0.95rem] text-ink/60">
            From a 4:00 PM evening check to a 7:00 AM morning update—all automated.
          </p>
        </div>

        <div
          aria-hidden="true"
          className="hidden lg:block max-w-[900px] mx-auto h-1.5 rounded-full bg-[#E6EFE4] relative overflow-hidden mb-8"
        >
          <div className="pipeline-rail-pulse" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PIPELINE_STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <PipelineCard
                key={step.title}
                step={step}
                icon={Icon ? <Icon /> : null}
                active={activeIdx === i}
                onFocus={() => setActiveIdx(i)}
                onPause={() => {
                  setPaused(true);
                  setActiveIdx(i);
                }}
                onResume={() => setPaused(false)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
