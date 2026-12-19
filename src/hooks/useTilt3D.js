import { useCallback, useRef } from 'react';

/**
 * Pointer-driven 3D perspective tilt + specular glare CSS variable hook.
 * Respects prefers-reduced-motion cleanly.
 */
export function useTilt3D({ maxTiltX = 5, maxTiltY = 7, lift = -3, glareOnly = false } = {}) {
  const ref = useRef(null);

  const onPointerMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      try {
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      } catch {
        // Proceed if matchMedia is unavailable
      }
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);

      if (!glareOnly) {
        const rotY = (px - 0.5) * maxTiltY;
        const rotX = (0.5 - py) * maxTiltX;
        el.style.transform = `perspective(920px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateY(${lift}px)`;
      }
    },
    [glareOnly, lift, maxTiltX, maxTiltY]
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el || glareOnly) return;
    el.style.transform = 'perspective(920px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  }, [glareOnly]);

  return { ref, onPointerMove, onPointerLeave };
}
