import { useEffect, useRef, useState } from 'react';
import { PLOT_RISKS, SARPANCH_KPIS, VILLAGE_NOTICE_TEXT } from '../../data/marketingData';
import { useToast } from '../ui/Toast';

function KpiValue({ target, suffix, decimals, animateTrigger }) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    let rafId = null;
    try {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        setVal(target);
        return undefined;
      }
    } catch {
      // ignore
    }

    const start = performance.now();
    const duration = 500;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) rafId = window.requestAnimationFrame(tick);
      else setVal(target);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [animateTrigger, target]);

  return (
    <>
      {val.toFixed(decimals)}
      {suffix}
    </>
  );
}

export default function SarpanchDashboardTab({ visitKey }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);
  const { showToast } = useToast();

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    []
  );

  const handleCopy = async () => {
    const finish = () => {
      setCopied(true);
      showToast('Village notice copied to clipboard');
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2500);
    };

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(VILLAGE_NOTICE_TEXT);
      } else {
        const ta = document.createElement('textarea');
        ta.value = VILLAGE_NOTICE_TEXT;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {
      // Still give crisp inline feedback if clipboard permission is blocked
    }
    finish();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-display font-bold text-lg sm:text-xl text-pine">
            Sarpanch Overview — Kanke Cluster
          </h3>
          <p className="text-[0.8rem] text-ink/55">
            Daily 4:00 PM IST bulletin · Morning calibration at 7:00 AM
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-white text-[0.82rem] font-semibold active:scale-[0.97] transition-all shrink-0 ${
            copied ? 'bg-sage' : 'bg-forest hover:bg-pine'
          }`}
        >
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={copied ? '2.6' : '2'}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {copied ? (
              <path d="M5 13l4 4L19 7" />
            ) : (
              <>
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </>
            )}
          </svg>
          <span>{copied ? 'Copied! ✓' : 'Copy Village Notice'}</span>
        </button>
      </div>

      {/* 4 KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {SARPANCH_KPIS.map((kpi) => (
          <div key={kpi.label} className={`rounded-2xl border p-4 ${kpi.cardClass}`}>
            <p className={`text-[0.68rem] font-bold uppercase tracking-wider ${kpi.labelClass}`}>
              {kpi.label}
            </p>
            <p
              className={`mt-1.5 font-display font-extrabold text-2xl tabular-nums ${kpi.valClass}`}
            >
              <KpiValue
                target={kpi.target}
                suffix={kpi.suffix}
                decimals={kpi.decimals}
                animateTrigger={visitKey}
              />
            </p>
            <p className={`text-[0.72rem] font-medium ${kpi.subClass}`}>{kpi.sub}</p>
          </div>
        ))}
      </div>

      {/* Plot Risk Table */}
      <div className="rounded-2xl border border-forest/10 overflow-hidden bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[580px]">
            <thead>
              <tr className="bg-[#F2F8F1] border-b border-forest/10 text-[0.68rem] uppercase tracking-wider text-forest font-bold">
                <th className="py-3 px-4">Crop &amp; Zone</th>
                <th className="py-3 px-4">Min Temp</th>
                <th className="py-3 px-4">Δ_local</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Action Window</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-forest/[0.08] text-[0.82rem]">
              {PLOT_RISKS.map((row) => (
                <tr key={row.crop} className={`transition-colors ${row.rowHover}`}>
                  <td className="py-3.5 px-4 font-semibold text-pine">
                    {row.crop}{' '}
                    <span className="font-hindi font-normal text-ink/55">· {row.hindi}</span>
                  </td>
                  <td className={`py-3.5 px-4 font-display font-bold tabular-nums ${row.tempClass}`}>
                    {row.temp}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-ink/70 tabular-nums">{row.offset}</td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.7rem] font-bold ${row.badgeClass}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-ink/70">{row.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
