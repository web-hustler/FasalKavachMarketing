import { useEffect, useRef, useState } from 'react';

/**
 * User-supplied winter village hero backdrop with a smooth fade-in
 * entrance, soft feathered edge fade, subtle pointer parallax, and
 * gentle pre-sunset mist wisps.
 */
export default function VillageBackdrop() {
  const layerRef = useRef(null);
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return undefined;
    if (img.complete) {
      const id = window.requestAnimationFrame(() => setLoaded(true));
      return () => window.cancelAnimationFrame(id);
    }
    return undefined;
  }, []);

  useEffect(() => {
    const el = layerRef.current;
    if (!el) return undefined;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) return undefined;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onPointerMove = (e) => {
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * -14;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * -6;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.055;
      currentY += (targetY - currentY) * 0.055;
      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) scale(1.045)`;
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[1] overflow-hidden select-none"
    >
      {/* Parallax village landscape illustration with smooth fade-in + soft fade */}
      <div
        ref={layerRef}
        className="absolute inset-0 w-full h-full will-change-transform"
        style={{ transform: 'translate3d(0, 0, 0) scale(1.045)' }}
      >
        <img
          ref={imgRef}
          src="/hero-village-bg.webp"
          alt=""
          decoding="async"
          fetchPriority="high"
          onLoad={() => setLoaded(true)}
          className={`hero-village-img w-full h-full object-cover object-[center_78%] sm:object-bottom ${
            loaded ? 'is-loaded' : ''
          }`}
        />
      </div>

      {/* Subtle warm golden-hour sun bloom aligned with the misty horizon glow */}
      <div className="hero-sun-glow absolute inset-0" />

      {/* Gentle horizontal winter mist wisps hovering along the village treeline */}
      <div className="hero-mist-band hero-mist-a" />
      <div className="hero-mist-band hero-mist-b" />

      {/* Calm feathered mint-cream fade scrims keeping copy razor-sharp */}
      <div className="hero-village-scrim absolute inset-0" />
    </div>
  );
}
