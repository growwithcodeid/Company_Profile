import React, { useEffect, useRef } from 'react';

const STAR_COLORS = [
  '16, 185, 129',  // Emerald 500
  '5, 150, 105',   // Emerald 600
  '13, 148, 136',  // Teal 600
  '99, 102, 241',  // Cosmic Indigo
  '245, 158, 11',  // Starlight Amber
];

/**
 * Full-viewport 60fps animated starfield & drifting micro-meteoroid dots.
 */
export default function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const stars = [];

    const initStars = () => {
      stars.length = 0;
      const count = width < 640 ? 45 : 90;
      for (let i = 0; i < count; i += 1) {
        const depth = 0.4 + Math.random() * 0.9;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: (0.9 + Math.random() * 1.5) * depth,
          vx: (-0.12 - Math.random() * 0.28) * depth,
          vy: (0.06 + Math.random() * 0.18) * depth,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          baseAlpha: 0.28 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.015 + Math.random() * 0.025,
          isSparkle: Math.random() > 0.85,
        });
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    resize();
    window.addEventListener('resize', resize);

    const drawSparkle = (cx, cy, r, color, alpha) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = `rgba(${color}, ${alpha})`;
      ctx.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const angle = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(angle) * r * 2.2, Math.sin(angle) * r * 2.2);
        ctx.lineTo(
          Math.cos(angle + Math.PI / 4) * r * 0.5,
          Math.sin(angle + Math.PI / 4) * r * 0.5
        );
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        s.phase += s.twinkleSpeed;

        if (s.x < -10) s.x = width + 10;
        if (s.y > height + 10) s.y = -10;

        const alpha = s.baseAlpha + Math.sin(s.phase) * 0.22;

        if (s.isSparkle) {
          drawSparkle(s.x, s.y, s.r, s.color, Math.max(0.15, alpha));
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.color}, ${Math.max(0.15, alpha)})`;
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
