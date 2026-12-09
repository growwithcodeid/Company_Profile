import React from 'react';

const SparkleStar = ({ className = 'w-4 h-4', delay = '0s' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`animate-twinkle ${className}`}
    style={{ animationDelay: delay }}
  >
    <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
  </svg>
);

/**
 * Outer-space / cosmic architectural background elements:
 * emerald-indigo aurora nebulae, ringed planets, twinkling 4-point stars,
 * constellation lines, and slowly rotating orbital rings.
 */
export default function SectionDecor({ variant = 'right', showRings = true }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 select-none"
      aria-hidden="true"
    >
      {/* Cosmic Nebula Clouds */}
      {variant === 'right' && (
        <>
          <div className="absolute -top-24 right-[4%] w-[420px] h-[420px] rounded-full bg-emerald-300/25 blur-[90px]" />
          <div className="absolute -bottom-16 left-[2%] w-[340px] h-[340px] rounded-full bg-indigo-300/18 blur-[85px]" />

          {/* Floating Ringed Planet (Saturn-style) */}
          <div className="hidden md:block absolute top-10 right-[6%] animate-float-slow">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/90 via-emerald-200/70 to-teal-500/40 border border-emerald-400/35 shadow-inner" />
              <div className="absolute w-28 h-8 rounded-full border-[1.5px] border-emerald-500/35 -rotate-18" />
              <div className="absolute w-24 h-6 rounded-full border border-teal-400/25 -rotate-18" />
            </div>
          </div>

          {/* Small Glowing Moon */}
          <div
            className="hidden md:block absolute bottom-12 left-[5%] w-12 h-12 rounded-full bg-gradient-to-tr from-teal-300/45 via-white/80 to-indigo-200/40 border border-emerald-300/35 animate-float-slow"
            style={{ animationDelay: '2.2s' }}
          />

          {/* Twinkling 4-Point Cosmic Stars */}
          <SparkleStar className="hidden sm:block absolute top-20 left-[9%] w-4 h-4 text-emerald-500/60" delay="0.3s" />
          <SparkleStar className="hidden sm:block absolute top-1/2 right-[4%] w-3.5 h-3.5 text-teal-500/55" delay="1.4s" />
          <SparkleStar className="hidden sm:block absolute bottom-20 left-[14%] w-3 h-3 text-indigo-400/50" delay="2.1s" />
        </>
      )}

      {variant === 'left' && (
        <>
          <div className="absolute -top-24 left-[4%] w-[420px] h-[420px] rounded-full bg-emerald-300/25 blur-[90px]" />
          <div className="absolute -bottom-16 right-[4%] w-[360px] h-[360px] rounded-full bg-indigo-300/18 blur-[85px]" />

          {/* Floating Planet with Crescent Glow */}
          <div className="hidden md:block absolute top-12 left-[6%] animate-float-slow" style={{ animationDelay: '1s' }}>
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-white/90 via-emerald-100/60 to-teal-400/35 border border-emerald-400/30 shadow-sm overflow-hidden">
              <div className="absolute -bottom-3 -right-3 w-20 h-20 rounded-full bg-emerald-500/15 blur-sm" />
            </div>
          </div>

          {/* Small Orbiting Satellite Sphere */}
          <div
            className="hidden md:block absolute bottom-12 right-[7%] w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-200/50 via-white/80 to-indigo-200/35 border border-emerald-300/35 animate-float-slow"
            style={{ animationDelay: '3s' }}
          />

          {/* Twinkling 4-Point Cosmic Stars */}
          <SparkleStar className="hidden sm:block absolute top-24 right-[10%] w-4 h-4 text-emerald-500/60" delay="0.6s" />
          <SparkleStar className="hidden sm:block absolute top-1/2 left-[4%] w-3 h-3 text-indigo-400/55" delay="1.8s" />
          <SparkleStar className="hidden sm:block absolute bottom-24 right-[14%] w-3.5 h-3.5 text-teal-500/55" delay="2.7s" />
        </>
      )}

      {variant === 'center' && (
        <>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[580px] h-[380px] rounded-full bg-emerald-300/22 blur-[95px]" />
          <div className="absolute top-12 right-[14%] w-[260px] h-[260px] rounded-full bg-indigo-300/15 blur-[80px]" />

          {/* Constellation SVG Connecting Stars on Left */}
          <svg
            className="hidden md:block absolute top-14 left-[4%] w-36 h-36 text-emerald-500/30"
            viewBox="0 0 120 120"
            fill="none"
          >
            <path d="M18 92 L48 56 L86 68 L104 22" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="18" cy="92" r="2.5" fill="#10B981" fillOpacity="0.6" />
            <circle cx="48" cy="56" r="3" fill="#0D9488" fillOpacity="0.6" />
            <circle cx="86" cy="68" r="2.5" fill="#6366F1" fillOpacity="0.5" />
            <circle cx="104" cy="22" r="3.5" fill="#10B981" fillOpacity="0.7" />
          </svg>

          {/* Floating Ringed Planet on Right */}
          <div className="hidden md:block absolute bottom-14 right-[5%] animate-float-slow" style={{ animationDelay: '1.5s' }}>
            <div className="relative w-20 h-20 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/90 via-emerald-200/60 to-indigo-300/35 border border-emerald-400/30" />
              <div className="absolute w-22 h-6 rounded-full border border-emerald-500/30 rotate-12" />
            </div>
          </div>

          <SparkleStar className="hidden sm:block absolute top-24 right-[11%] w-3.5 h-3.5 text-emerald-500/60" delay="0.9s" />
          <SparkleStar className="hidden sm:block absolute bottom-24 left-[11%] w-4 h-4 text-teal-500/55" delay="2.2s" />
        </>
      )}

      {/* Slowly Rotating Cosmic Orbital Rings */}
      {showRings && (
        <svg
          className={`hidden sm:block absolute top-1/2 -translate-y-1/2 w-[480px] h-[480px] text-emerald-500/20 ${
            variant === 'left' ? '-left-44' : '-right-44'
          }`}
          viewBox="0 0 400 400"
          fill="none"
        >
          <g className="origin-center animate-orbit-slow">
            <circle cx="200" cy="200" r="85" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 6" />
            <circle cx="200" cy="200" r="135" stroke="currentColor" strokeWidth="1.2" />
            <circle cx="200" cy="200" r="185" stroke="currentColor" strokeWidth="1.2" strokeDasharray="6 8" />
            {/* Orbiting Moons */}
            <circle cx="200" cy="65" r="5" fill="#10B981" fillOpacity="0.55" />
            <circle cx="335" cy="200" r="3.5" fill="#6366F1" fillOpacity="0.45" />
            <circle cx="65" cy="200" r="3" fill="#0D9488" fillOpacity="0.5" />
          </g>
        </svg>
      )}
    </div>
  );
}
