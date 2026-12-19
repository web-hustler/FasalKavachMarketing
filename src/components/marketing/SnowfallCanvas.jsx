import { useEffect, useRef } from 'react';

/**
 * Non-blocking, pre-rendered 3-layer soft white winter snowfall overlay.
 * (~285 flakes desktop, ~165 mobile) with stacked sin-wave rolling wind gusts.
 */
export default function SnowfallCanvas({ active = true }) {
  const canvasRef = useRef(null);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    let rafId = null;
    let cleanup = null;

    try {
      const canvas = canvasRef.current;
      if (!canvas || !canvas.getContext) return undefined;
      const ctx = canvas.getContext('2d');

      const prefersReduced =
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      const motionFactor = prefersReduced ? 0.35 : 1;

      const createSprite = (size, innerAlpha, midAlpha, crisp) => {
        const c = document.createElement('canvas');
        c.width = size;
        c.height = size;
        const gctx = c.getContext('2d');
        const r = size / 2;
        const grad = gctx.createRadialGradient(r, r, crisp ? r * 0.08 : 0, r, r, r);
        if (crisp) {
          grad.addColorStop(0, `rgba(255, 255, 255, ${innerAlpha})`);
          grad.addColorStop(0.45, `rgba(250, 253, 251, ${midAlpha})`);
          grad.addColorStop(0.76, 'rgba(210, 232, 219, 0.2)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 255, 255, ${innerAlpha})`);
          grad.addColorStop(0.42, `rgba(248, 252, 249, ${midAlpha})`);
          grad.addColorStop(0.76, 'rgba(220, 238, 226, 0.14)');
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        gctx.fillStyle = grad;
        gctx.fillRect(0, 0, size, size);
        return c;
      };

      const sprites = [
        createSprite(14, 0.98, 0.72, true),
        createSprite(24, 0.92, 0.52, false),
        createSprite(42, 0.72, 0.3, false),
      ];

      let vw = window.innerWidth;
      let vh = window.innerHeight;
      let flakes = [];

      const targetCount = () => (window.innerWidth < 768 ? 165 : 285);

      const initFlake = (f, randomY) => {
        const roll = Math.random();
        const layer = roll < 0.58 ? 0 : roll < 0.88 ? 1 : 2;
        f.layer = layer;
        f.x = Math.random() * vw;
        f.y = randomY ? Math.random() * vh : -30 - Math.random() * 50;
        f.size =
          layer === 0
            ? 4.2 + Math.random() * 3.8
            : layer === 1
              ? 8 + Math.random() * 5.5
              : 13.5 + Math.random() * 9.5;
        const baseSpeed = layer === 0 ? 0.48 : layer === 1 ? 0.88 : 1.38;
        f.vy = baseSpeed + Math.random() * (layer === 2 ? 0.65 : 0.35);
        f.vxBase = (Math.random() - 0.5) * (layer === 2 ? 0.4 : 0.2);
        f.phase = Math.random() * Math.PI * 2;
        f.swayAmp =
          (layer === 0 ? 0.16 : layer === 1 ? 0.36 : 0.6) * (0.7 + Math.random() * 0.5);
        f.swayFreq = 0.008 + Math.random() * 0.011;
        f.alpha =
          layer === 0
            ? 0.52 + Math.random() * 0.3
            : layer === 1
              ? 0.54 + Math.random() * 0.26
              : 0.34 + Math.random() * 0.22;
        return f;
      };

      const drawRoundedRect = (x, y, w, h, r) => {
        const rad = Math.min(r, w / 2, h / 2);
        ctx.beginPath();
        ctx.moveTo(x + rad, y);
        ctx.lineTo(x + w - rad, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
        ctx.lineTo(x + w, y + h - rad);
        ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
        ctx.lineTo(x + rad, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
        ctx.lineTo(x, y + rad);
        ctx.quadraticCurveTo(x, y, x + rad, y);
        ctx.closePath();
      };

      const populate = () => {
        const count = targetCount();
        flakes = Array.from({ length: count }, () => initFlake({}, true));
      };

      const resize = () => {
        vw = window.innerWidth;
        vh = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(vw * dpr);
        canvas.height = Math.floor(vh * dpr);
        canvas.style.width = `${vw}px`;
        canvas.style.height = `${vh}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (Math.abs(flakes.length - targetCount()) > 30) populate();
      };

      resize();
      populate();
      window.addEventListener('resize', resize, { passive: true });

      let tick = 0;
      const render = () => {
        if (activeRef.current) {
          tick += 0.012 * motionFactor;
          const gust =
            (Math.sin(tick * 0.62) * 0.56 +
              Math.sin(tick * 1.37 + 1.4) * 0.26 +
              Math.sin(tick * 0.23) * 0.2) *
            motionFactor;

          ctx.clearRect(0, 0, vw, vh);
          for (let i = 0; i < flakes.length; i += 1) {
            const f = flakes[i];
            const layerWind = f.layer === 0 ? 0.45 : f.layer === 1 ? 0.85 : 1.35;
            f.x += (f.vxBase + gust * layerWind + Math.sin(f.phase) * f.swayAmp) * motionFactor;
            f.y += f.vy * motionFactor;
            f.phase += f.swayFreq;

            if (f.y > vh + f.size) initFlake(f, false);
            else if (f.x > vw + f.size) f.x = -f.size;
            else if (f.x < -f.size) f.x = vw + f.size;

            ctx.globalAlpha = f.alpha;
            ctx.drawImage(sprites[f.layer], f.x - f.size / 2, f.y - f.size / 2, f.size, f.size);
          }

          // Gently soften snowfall over the deep-forest AWS card so text stays crisp
          const archEl = document.querySelector('#architecture .bg-forest');
          if (archEl) {
            const rect = archEl.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < vh) {
              ctx.save();
              ctx.globalCompositeOperation = 'destination-out';
              ctx.globalAlpha = 0.78;
              drawRoundedRect(rect.left, rect.top, rect.width, rect.height, 32);
              ctx.fillStyle = '#000000';
              ctx.fill();
              ctx.restore();
            }
          }

          ctx.globalAlpha = 1;
        }
        rafId = window.requestAnimationFrame(render);
      };

      rafId = window.requestAnimationFrame(render);
      cleanup = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    } catch {
      // Fail silently so UI stays crisp if canvas is unavailable
    }

    return () => cleanup?.();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`fixed inset-0 w-screen h-screen pointer-events-none z-[45] transition-opacity duration-[420ms] ease-out ${
        active ? 'opacity-100' : 'opacity-0'
      }`}
    />
  );
}
