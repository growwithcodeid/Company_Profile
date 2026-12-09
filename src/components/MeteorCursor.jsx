import React, { useEffect, useRef } from 'react';

const COLORS = [
  '16, 185, 129',  // Emerald 500
  '52, 211, 153',  // Emerald 400
  '13, 148, 136',  // Teal 600
  '251, 191, 36',  // Starlight Amber
  '99, 102, 241',  // Cosmic Indigo
];

/**
 * Lightweight 60fps Canvas meteoroid & stardust spark trail on mouse move.
 */
export default function MeteorCursor() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId = null;
    const particles = [];
    const trail = [];
    let lastPos = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnParticles = (x, y, vxBase, vyBase) => {
      const count = 2;
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.4 + Math.random() * 1.6;
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: vxBase * -0.12 + Math.cos(angle) * speed,
          vy: vyBase * -0.12 + Math.sin(angle) * speed + 0.15,
          size: 1.8 + Math.random() * 2.8,
          alpha: 0.95,
          decay: 0.024 + Math.random() * 0.022,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          isStar: Math.random() > 0.65,
        });
      }
      if (particles.length > 110) {
        particles.splice(0, particles.length - 110);
      }
    };

    const handleMouseMove = (e) => {
      const { clientX: x, clientY: y } = e;
      const vx = lastPos ? x - lastPos.x : 0;
      const vy = lastPos ? y - lastPos.y : 0;

      // Only spawn when cursor actually travels a few pixels
      if (!lastPos || Math.hypot(vx, vy) > 3) {
        spawnParticles(x, y, vx, vy);
        trail.push({ x, y, alpha: 0.55 });
        if (trail.length > 10) trail.shift();
        lastPos = { x, y };
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const drawStar = (cx, cy, r, color, alpha) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = `rgba(${color}, ${alpha})`;
      ctx.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const angle = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(angle) * r * 1.7, Math.sin(angle) * r * 1.7);
        ctx.lineTo(
          Math.cos(angle + Math.PI / 4) * r * 0.45,
          Math.sin(angle + Math.PI / 4) * r * 0.45
        );
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Draw subtle fading meteor tail connecting recent cursor positions
      for (let i = 1; i < trail.length; i += 1) {
        const p1 = trail[i - 1];
        const p2 = trail[i];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(16, 185, 129, ${p2.alpha * (i / trail.length)})`;
        ctx.lineWidth = (i / trail.length) * 2.4;
        ctx.lineCap = 'round';
        ctx.stroke();
        p1.alpha *= 0.9;
      }
      for (let i = trail.length - 1; i >= 0; i -= 1) {
        trail[i].alpha -= 0.035;
        if (trail[i].alpha <= 0.02) trail.splice(i, 1);
      }

      // Draw & update meteoroid spark particles
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
        } else if (p.isStar) {
          drawStar(p.x, p.y, p.size, p.color, p.alpha);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.shadowBlur = 8;
          ctx.shadowColor = `rgba(${p.color}, 0.65)`;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-40"
      aria-hidden="true"
    />
  );
}
