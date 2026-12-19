import { useEffect, useState } from 'react';

/**
 * Fixed 3px scroll progress hairline (#0F5E2E -> #2E8B57 -> #FEC84B).
 */
export default function ScrollProgressBar() {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setPercent(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 h-[3px] z-[60] pointer-events-none transition-[width] duration-75 linear"
      style={{
        width: `${percent.toFixed(2)}%`,
        background: 'linear-gradient(90deg, #0F5E2E 0%, #2E8B57 52%, #FEC84B 100%)',
      }}
    />
  );
}
