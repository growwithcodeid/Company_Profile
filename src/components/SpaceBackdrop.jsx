import React from 'react';

const RocketIllustration = ({ className = '' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    className={`w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_8px_18px_rgba(16,185,129,0.3)] ${className}`}
    aria-hidden="true"
  >
    <g transform="rotate(45 40 40)">
      <g className="animate-thruster">
        <path d="M34 56 L40 74 L46 56 Z" fill="url(#rocketFlame)" />
        <path d="M37 56 L40 67 L43 56 Z" fill="#FEF3C7" />
      </g>
      <path d="M31 44 L22 55 L31 53 Z" fill="#059669" />
      <path d="M49 44 L58 55 L49 53 Z" fill="#059669" />
      <path
        d="M40 12 C48 22, 50 36, 48 54 L32 54 C30 36, 32 22, 40 12 Z"
        fill="#FFFFFF"
        stroke="#0F766E"
        strokeWidth="1.8"
      />
      <path
        d="M40 12 C44.5 17.5, 47 23, 47.8 27 L32.2 27 C33 23, 35.5 17.5, 40 12 Z"
        fill="#10B981"
      />
      <circle cx="40" cy="36" r="5" fill="#E0F2FE" stroke="#059669" strokeWidth="1.8" />
      <circle cx="38.5" cy="34.5" r="1.4" fill="#FFFFFF" />
      <rect x="34" y="54" width="12" height="3.5" rx="1.5" fill="#0F172A" />
    </g>
    <defs>
      <linearGradient id="rocketFlame" x1="40" y1="56" x2="40" y2="74" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="55%" stopColor="#10B981" />
        <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

const AstronautIllustration = ({ className = '' }) => (
  <svg
    viewBox="0 0 90 90"
    fill="none"
    className={`w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_10px_22px_rgba(16,185,129,0.22)] ${className}`}
    aria-hidden="true"
  >
    <rect x="25" y="39" width="40" height="24" rx="6" fill="#D1FAE5" stroke="#059669" strokeWidth="1.6" />
    <path d="M28 45 C19 42, 16 34, 20 29" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
    <path d="M28 45 C19 42, 16 34, 20 29" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="20" cy="29" r="3.5" fill="#10B981" />
    <path d="M62 45 C70 49, 73 56, 68 61" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
    <path d="M62 45 C70 49, 73 56, 68 61" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="68" cy="61" r="3.5" fill="#10B981" />
    <path d="M37 64 L33 78" stroke="#FFFFFF" strokeWidth="7.5" strokeLinecap="round" />
    <path d="M37 64 L33 78" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M53 64 L57 77" stroke="#FFFFFF" strokeWidth="7.5" strokeLinecap="round" />
    <path d="M53 64 L57 77" stroke="#0F766E" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="28" y="75" width="9" height="4.5" rx="2.2" fill="#10B981" />
    <rect x="53" y="74" width="9" height="4.5" rx="2.2" fill="#10B981" />
    <rect x="31" y="40" width="28" height="26" rx="9" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.8" />
    <rect x="37" y="46" width="16" height="10" rx="3" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.2" />
    <circle cx="41" cy="51" r="1.6" fill="#10B981" />
    <circle cx="45.5" cy="51" r="1.6" fill="#0D9488" />
    <rect x="48.5" y="49.8" width="2.5" height="2.5" rx="0.6" fill="#F59E0B" />
    <circle cx="45" cy="26" r="16" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.8" />
    <rect x="33" y="18" width="24" height="15" rx="7.5" fill="#0F172A" />
    <path d="M37 22 Q41 19 47 21" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="52" cy="24" r="1.2" fill="#A7F3D0" />
  </svg>
);

const SpinningRingedPlanet = ({ className = '', tone = 'emerald' }) => {
  const gradId = tone === 'indigo' ? 'planetIndigoGrad' : 'planetEmeraldGrad';
  const ringColor = tone === 'indigo' ? '#6366F1' : '#10B981';

  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      className={`w-28 h-28 sm:w-36 sm:h-36 drop-shadow-[0_10px_24px_rgba(16,185,129,0.2)] ${className}`}
      aria-hidden="true"
    >
      {/* Back Half of Planetary Ring */}
      <g transform="rotate(-20 70 70)">
        <ellipse
          cx="70"
          cy="70"
          rx="58"
          ry="16"
          stroke={ringColor}
          strokeOpacity="0.35"
          strokeWidth="4"
        />
        <ellipse
          cx="70"
          cy="70"
          rx="48"
          ry="12"
          stroke="#0D9488"
          strokeOpacity="0.25"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
      </g>

      {/* Planet Sphere */}
      <circle cx="70" cy="70" r="28" fill={`url(#${gradId})`} stroke="#0F766E" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Atmospheric Bands on Planet */}
      <path d="M46 61 Q70 67 94 61" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M44 72 Q70 79 96 72" stroke="#0F766E" strokeOpacity="0.2" strokeWidth="2" strokeLinecap="round" />
      <circle cx="60" cy="58" r="5" fill="#FFFFFF" fillOpacity="0.35" />

      {/* Front Arc of Ring */}
      <g transform="rotate(-20 70 70)">
        <path
          d="M12 70 A58 16 0 0 0 128 70"
          stroke={ringColor}
          strokeOpacity="0.6"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      {/* Orbiting Moons Spinning Around the Planet */}
      <g className="origin-center animate-orbit-medium">
        <circle cx="70" cy="14" r="4.5" fill="#FFFFFF" stroke={ringColor} strokeWidth="2" />
        <circle cx="122" cy="84" r="3" fill="#F59E0B" fillOpacity="0.85" />
        <circle cx="22" cy="96" r="2.5" fill="#34D399" />
      </g>

      <defs>
        <radialGradient id="planetEmeraldGrad" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="45%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#047857" />
        </radialGradient>
        <radialGradient id="planetIndigoGrad" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#EEF2FF" />
          <stop offset="45%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#0F766E" />
        </radialGradient>
      </defs>
    </svg>
  );
};

const CrescentMoonCluster = ({ className = '' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    className={`w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_8px_18px_rgba(245,158,11,0.18)] ${className}`}
    aria-hidden="true"
  >
    {/* Glowing Crescent Moon */}
    <path
      d="M58 22 C41 24, 30 39, 32 56 C34 71, 47 82, 63 80 C51 77, 43 66, 44 52 C45 38, 51 28, 58 22 Z"
      fill="url(#moonGold)"
      stroke="#D97706"
      strokeOpacity="0.4"
      strokeWidth="1.4"
    />
    {/* Twinkling Stars Around Moon */}
    <path d="M72 30 L74 36 L80 38 L74 40 L72 46 L70 40 L64 38 L70 36 Z" fill="#10B981" fillOpacity="0.7" className="animate-twinkle" />
    <circle cx="65" cy="58" r="2.2" fill="#F59E0B" fillOpacity="0.75" />
    <circle cx="24" cy="34" r="2" fill="#0D9488" fillOpacity="0.6" />
    <defs>
      <linearGradient id="moonGold" x1="32" y1="22" x2="63" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FEF3C7" />
        <stop offset="100%" stopColor="#FBBF24" />
      </linearGradient>
    </defs>
  </svg>
);

const SatelliteIllustration = ({ className = '' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    className={`w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)] ${className}`}
    aria-hidden="true"
  >
    <g transform="rotate(-22 40 40)">
      <rect x="8" y="33" width="18" height="14" rx="2" fill="#0D9488" fillOpacity="0.85" stroke="#0F766E" strokeWidth="1.3" />
      <line x1="14" y1="33" x2="14" y2="47" stroke="#A7F3D0" strokeWidth="0.8" />
      <line x1="20" y1="33" x2="20" y2="47" stroke="#A7F3D0" strokeWidth="0.8" />
      <rect x="54" y="33" width="18" height="14" rx="2" fill="#0D9488" fillOpacity="0.85" stroke="#0F766E" strokeWidth="1.3" />
      <line x1="60" y1="33" x2="60" y2="47" stroke="#A7F3D0" strokeWidth="0.8" />
      <line x1="66" y1="33" x2="66" y2="47" stroke="#A7F3D0" strokeWidth="0.8" />
      <line x1="26" y1="40" x2="54" y2="40" stroke="#334155" strokeWidth="2.5" />
      <rect x="33" y="31" width="14" height="18" rx="3" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.6" />
      <circle cx="40" cy="40" r="2.5" fill="#10B981" />
      <path d="M36 53 Q40 58 44 53" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M33 57 Q40 64 47 57" stroke="#10B981" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
    </g>
  </svg>
);

const UfoIllustration = ({ className = '' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    className={`w-16 h-16 sm:w-20 sm:h-20 drop-shadow-[0_8px_16px_rgba(16,185,129,0.2)] ${className}`}
    aria-hidden="true"
  >
    <path d="M30 46 L20 68 L60 68 L50 46 Z" fill="url(#ufoBeam)" />
    <path d="M27 36 C27 24, 53 24, 53 36 Z" fill="#D1FAE5" stroke="#059669" strokeWidth="1.6" />
    <ellipse cx="40" cy="39" rx="26" ry="8" fill="#FFFFFF" stroke="#0F766E" strokeWidth="1.8" />
    <circle cx="24" cy="39" r="2" fill="#10B981" />
    <circle cx="34" cy="41" r="2" fill="#F59E0B" />
    <circle cx="46" cy="41" r="2" fill="#10B981" />
    <circle cx="56" cy="39" r="2" fill="#0D9488" />
    <defs>
      <linearGradient id="ufoBeam" x1="40" y1="46" x2="40" y2="68" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

const MeteoroidRock = ({ className = '', delay = '0s', size = 'w-12 h-12' }) => (
  <div
    className={`pointer-events-none animate-meteoroid-drift ${className}`}
    style={{ animationDelay: delay }}
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={`${size} drop-shadow-[0_6px_12px_rgba(15,23,42,0.18)]`}
    >
      {/* Faceted Rocky Meteoroid Hull */}
      <path
        d="M22 10 L42 12 L54 26 L50 45 L34 54 L16 48 L10 30 Z"
        fill="url(#meteoroidRockGrad)"
        stroke="#0F766E"
        strokeOpacity="0.4"
        strokeWidth="1.4"
      />
      {/* Rocky Craters & Emerald Mineral Glints */}
      <circle cx="27" cy="24" r="4.5" fill="#334155" fillOpacity="0.35" />
      <circle cx="40" cy="36" r="6" fill="#334155" fillOpacity="0.3" />
      <circle cx="23" cy="40" r="2.8" fill="#10B981" fillOpacity="0.5" />
      <circle cx="38" cy="21" r="2" fill="#34D399" fillOpacity="0.65" />
      <defs>
        <linearGradient id="meteoroidRockGrad" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="55%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

const MeteorStreak = ({ className = '', delay = '0s', accent = 'emerald' }) => {
  const tailGradient =
    accent === 'indigo'
      ? 'from-indigo-500/85 via-emerald-400/45 to-transparent'
      : 'from-emerald-500/90 via-teal-400/50 to-transparent';

  const headColor = accent === 'indigo' ? 'bg-indigo-400' : 'bg-emerald-400';

  return (
    <div
      className={`pointer-events-none flex items-center animate-meteor-fall ${className}`}
      style={{ animationDelay: delay }}
      aria-hidden="true"
    >
      <span
        className={`w-3 h-3 rounded-full ${headColor} shadow-[0_0_14px_4px_rgba(16,185,129,0.55)] shrink-0`}
      />
      <span className={`w-32 sm:w-44 h-[3px] rounded-full bg-gradient-to-r ${tailGradient}`} />
    </div>
  );
};

export default function SpaceBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 select-none"
      aria-hidden="true"
    >
      {/* Spinning Ringed Planets with Orbiting Moons */}
      <div className="hidden sm:block absolute top-[12%] right-[5%] animate-float-slow">
        <SpinningRingedPlanet tone="emerald" />
      </div>
      <div
        className="hidden sm:block absolute top-[62%] left-[4%] animate-float-slow"
        style={{ animationDelay: '2.5s' }}
      >
        <SpinningRingedPlanet tone="indigo" />
      </div>

      {/* Glowing Crescent Moon & Star Cluster */}
      <div className="hidden sm:block absolute top-[48%] right-[4%] animate-float-slow" style={{ animationDelay: '1.8s' }}>
        <CrescentMoonCluster />
      </div>

      {/* Flying Rockets */}
      <div className="hidden sm:block absolute top-[5%] left-[4%] animate-rocket-flight">
        <RocketIllustration />
      </div>
      <div
        className="hidden sm:block absolute top-[76%] right-[5%] animate-rocket-flight"
        style={{ animationDelay: '7s' }}
      >
        <RocketIllustration />
      </div>

      {/* Floating Astronauts */}
      <div className="hidden sm:block absolute top-[26%] right-[4%] animate-astronaut">
        <AstronautIllustration />
      </div>
      <div
        className="hidden sm:block absolute top-[82%] left-[4%] animate-astronaut"
        style={{ animationDelay: '3.5s' }}
      >
        <AstronautIllustration />
      </div>

      {/* Orbiting Satellite */}
      <div
        className="hidden sm:block absolute top-[38%] left-[4%] animate-float-slow opacity-95"
        style={{ animationDelay: '1.2s' }}
      >
        <SatelliteIllustration />
      </div>

      {/* Gliding UFO */}
      <div className="hidden sm:block absolute top-[90%] right-[7%] animate-ufo opacity-90">
        <UfoIllustration />
      </div>

      {/* Moving Tumbling Rocky Meteoroids */}
      <MeteoroidRock className="absolute top-[9%] left-[12%]" delay="0s" size="w-11 h-11" />
      <MeteoroidRock className="hidden sm:block absolute top-[24%] left-[18%]" delay="4.2s" size="w-14 h-14" />
      <MeteoroidRock className="hidden sm:block absolute top-[44%] right-[14%]" delay="8.5s" size="w-12 h-12" />
      <MeteoroidRock className="absolute top-[59%] left-[11%]" delay="2.5s" size="w-10 h-10" />
      <MeteoroidRock className="hidden sm:block absolute top-[86%] right-[16%]" delay="6.8s" size="w-14 h-14" />

      {/* Active Meteor Shower Across All Sections */}
      <MeteorStreak className="absolute top-[4%] right-[16%]" delay="0s" accent="emerald" />
      <MeteorStreak className="absolute top-[16%] right-[8%]" delay="2.2s" accent="indigo" />
      <MeteorStreak className="absolute top-[33%] right-[18%]" delay="4.1s" accent="emerald" />
      <MeteorStreak className="absolute top-[49%] right-[10%]" delay="1.1s" accent="indigo" />
      <MeteorStreak className="absolute top-[66%] right-[16%]" delay="3.4s" accent="emerald" />
      <MeteorStreak className="absolute top-[83%] right-[11%]" delay="5.2s" accent="indigo" />
    </div>
  );
}
