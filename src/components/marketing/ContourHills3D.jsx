import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Subtle sunlit Three.js 3D terraced agricultural contour hills
 * (#DFF2DB, #2E8B57, #0F5E2E) with mouse-parallax and safe WebGL fallback.
 */
export default function ContourHills3D() {
  const wrapRef = useRef(null);

  useEffect(() => {
    let rafId = null;
    let renderer = null;
    let disposeAll = null;

    try {
      const wrap = wrapRef.current;
      if (!wrap) return undefined;

      const prefersReduced =
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      const width = wrap.clientWidth || window.innerWidth;
      const height = wrap.clientHeight || 620;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 3.8, 11.2);
      camera.lookAt(0, -0.6, 0);

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      wrap.appendChild(renderer.domElement);

      scene.add(new THREE.AmbientLight(0xfff7eb, 0.92));
      const sunLight = new THREE.DirectionalLight(0xfec84b, 0.45);
      sunLight.position.set(10, 12, 6);
      scene.add(sunLight);

      const configs = [
        { color: 0xd9eed5, opacity: 0.42, y: -0.75, z: -2.0, amp: 0.56, freq: 0.34, speed: 0.35 },
        { color: 0x2e8b57, opacity: 0.15, y: -1.35, z: -0.6, amp: 0.68, freq: 0.28, speed: 0.26 },
        { color: 0x0f5e2e, opacity: 0.1, y: -1.85, z: 0.8, amp: 0.52, freq: 0.32, speed: 0.22 },
      ];

      const layers = configs.map((cfg) => {
        const geo = new THREE.PlaneGeometry(28, 13, 44, 24);
        geo.rotateX(-Math.PI / 2.3);
        const mat = new THREE.MeshLambertMaterial({
          color: cfg.color,
          transparent: true,
          opacity: cfg.opacity,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(0, cfg.y, cfg.z);
        scene.add(mesh);

        const posAttr = geo.attributes.position;
        const baseY = new Float32Array(posAttr.count);
        for (let i = 0; i < posAttr.count; i += 1) {
          baseY[i] = posAttr.getY(i);
        }
        return { geo, mat, baseY, cfg };
      });

      let mouseX = 0;
      let mouseY = 0;
      let smoothX = 0;
      let smoothY = 0;

      const onPointerMove = (e) => {
        mouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        mouseY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      };

      const onResize = () => {
        const w = wrap.clientWidth || window.innerWidth;
        const h = wrap.clientHeight || 620;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      let clock = 0;
      const animate = () => {
        rafId = window.requestAnimationFrame(animate);
        clock += prefersReduced ? 0.004 : 0.013;

        smoothX += (mouseX - smoothX) * 0.04;
        smoothY += (mouseY - smoothY) * 0.04;
        camera.position.x = smoothX * 0.75;
        camera.position.y = 3.8 - smoothY * 0.28;
        camera.lookAt(0, -0.6, 0);

        for (let m = 0; m < layers.length; m += 1) {
          const item = layers[m];
          const pos = item.geo.attributes.position;
          const { baseY, cfg } = item;
          for (let i = 0; i < pos.count; i += 1) {
            const x = pos.getX(i);
            const z = pos.getZ(i);
            const wave =
              Math.sin(x * cfg.freq + clock * cfg.speed) *
              Math.cos(z * 0.36 + clock * 0.2) *
              cfg.amp;
            pos.setY(i, baseY[i] + wave);
          }
          pos.needsUpdate = true;
        }
        renderer.render(scene, camera);
      };

      animate();

      disposeAll = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('resize', onResize);
        layers.forEach((l) => {
          l.geo.dispose();
          l.mat.dispose();
        });
        renderer.dispose();
        if (renderer.domElement.parentNode === wrap) {
          wrap.removeChild(renderer.domElement);
        }
      };
    } catch {
      // Graceful fallback: hero gradient + bottom SVG contour waves remain crisp
    }

    return () => disposeAll?.();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[1] overflow-hidden"
    />
  );
}
