import React from 'react';
import { Sparkles } from 'lucide-react';

// Official Tech Icons
const ReactIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
    <ellipse cx="50" cy="50" rx="10" ry="26" stroke="#00D8FE" strokeWidth="5" transform="rotate(30 50 50)" />
    <ellipse cx="50" cy="50" rx="10" ry="26" stroke="#00D8FE" strokeWidth="5" transform="rotate(90 50 50)" />
    <ellipse cx="50" cy="50" rx="10" ry="26" stroke="#00D8FE" strokeWidth="5" transform="rotate(150 50 50)" />
    <circle cx="50" cy="50" r="5" fill="#00D8FE" />
  </svg>
);

const NextIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="currentColor">
    <circle cx="50" cy="50" r="46" fill="#0F172A" />
    <path d="M36 32v36h6V45.2l20.4 22.8H68V32h-6v22.8L41.6 32H36z" fill="#FFFFFF" />
  </svg>
);

const TypeScriptIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6">
    <rect width="100" height="100" rx="20" fill="#3178C6" />
    <path d="M22 36h28v7H39v29h-7V43h-10v-7zm30 19c0-6 4-10 11-10 7 0 10 4 10 9v2h-7c0-3-1-5-4-5s-4 2-4 4c0 3 2 4 6 5 8 3 10 6 10 12 0 6-4 10-11 10s-11-4-11-10v-2h7c0 4 2 5 5 5s4-2 4-4c0-3-2-4-6-5-8-3-10-6-10-11z" fill="#FFFFFF" />
  </svg>
);

const TailwindIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
    <path d="M26 48c3.2-12.8 11.2-19.2 24-19.2 16 0 18.7 11.7 27.2 16.5C83 48.4 89.2 46 95 38c-3.2 12.8-11.2 19.2-24 19.2-16 0-18.7-11.7-27.2-16.5C38 37.6 31.8 40 26 48zm-21 21c3.2-12.8 11.2-19.2 24-19.2 16 0 18.7 11.7 27.2 16.5 5.8 3.1 12 0.7 17.8-7.3-3.2 12.8-11.2 19.2-24 19.2-16 0-18.7-11.7-27.2-16.5C17 58.6 10.8 61 5 69z" fill="#38BDF8" />
  </svg>
);

const NodeIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
    <path d="M50 14L81 32v36L50 86 19 68V32L50 14z" fill="#539E43" />
    <path d="M50 30c-11 0-16 6-16 14 0 9 6 13 14 15 6 1 8 2 8 4 0 3-2 5-6 5-5 0-7-2-7-6h-6c0 7 5 12 13 12 9 0 15-5 15-13 0-9-5-12-14-14-6-1-8-3-8-5 0-3 2-4 5-4 4 0 6 2 7 5h6c-1-6-5-13-14-13z" fill="#FFFFFF" />
  </svg>
);

const PostgresIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
    <path d="M49 18c-14 0-25 10-25 23 0 10 6 18 15 21v13l10-6c3 1 6 1 10 1 14 0 25-10 25-23S73 18 49 18z" fill="#336791" />
    <path d="M46 36c-2 0-3 2-3 4 0 3 2 4 4 4 3 0 5-1 5-4 0-2-2-4-6-4z" fill="#FFFFFF" />
  </svg>
);

const ViteIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
    <path d="M83 20L51 86 17 20l33 9 33-9z" fill="url(#viteGrad)" />
    <path d="M53 23L33 53h14l-4 24 20-30H49l4-24z" fill="#FFD62E" />
    <defs>
      <linearGradient id="viteGrad" x1="17" y1="20" x2="83" y2="86" gradientUnits="userSpaceOnUse">
        <stop stopColor="#41D1FF" />
        <stop offset="1" stopColor="#BD34FE" />
      </linearGradient>
    </defs>
  </svg>
);

const SupabaseIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
    <path d="M55 12L20 54h27L38 88l42-48H52l12-28h-9z" fill="url(#supaGrad)" />
    <defs>
      <linearGradient id="supaGrad" x1="20" y1="12" x2="80" y2="88" gradientUnits="userSpaceOnUse">
        <stop stopColor="#24E494" />
        <stop offset="1" stopColor="#3ECF8E" />
      </linearGradient>
    </defs>
  </svg>
);

const DockerIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
    <path d="M26 44h8v8h-8zm10 0h8v8h-8zm10 0h8v8h-8zm10 0h8v8h-8zm-20-10h8v8h-8zm10 0h8v8h-8zm10 0h8v8h-8zm10 0h8v8h-8zm-10-10h8v8h-8z" fill="#2496ED" />
    <path d="M89 53c-2-7-9-9-9-9-3-2-8-1-12 1-7-1-14 1-19 5-6-1-14 1-18 6-5 6-7 14-3 21 6 10 20 12 33 11 13-1 26-7 29-19 3 0 7-3 8-7 1-4 0-6-1-9z" fill="#2496ED" />
  </svg>
);

const FigmaIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
    <path d="M34 16h16v18H34a9 9 0 0 1 0-18z" fill="#F24E1E" />
    <path d="M50 16h16a9 9 0 0 1 0 18H50V16z" fill="#FF7262" />
    <path d="M34 34h16v18H34a9 9 0 0 1 0-18z" fill="#A259FF" />
    <path d="M50 34h16a9 9 0 0 1 0 18 9 9 0 0 1-16 0V34z" fill="#1ABCFE" />
    <path d="M34 52h16v9a9 9 0 0 1-9 9 9 9 0 0 1-7-18z" fill="#0ACF83" />
  </svg>
);

const JSIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6">
    <rect width="100" height="100" rx="20" fill="#F7DF1E" />
    <path d="M35 38v27c0 8-5 11-12 11-4 0-8-1-10-3l3-6c2 1 4 2 7 2 4 0 6-2 6-5V38h6zm24 0c8 0 13 4 13 11 0 8-5 12-10 14-3 1-4 2-4 3 0 2 2 3 5 3s6-1 8-3l3 6c-3 2-7 3-11 3-9 0-14-5-14-12 0-7 5-11 10-13 4-2 5-2 5-3 0-1-1-2-4-2-3 0-5 1-7 3l-3-6c3-3 7-4 11-4z" fill="#000000" />
  </svg>
);

const PythonIcon = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6" fill="none">
    <path d="M49 12c-15 0-14 7-14 7l0 7h15v2H26s-10 1-10 15 9 14 9 14h5v-7c0-8 7-8 7-8h14s7 0 7-7V25s1-13-9-13zm-5 6c2 0 3 1 3 3s-1 3-3 3-3-1-3-3 1-3 3-3z" fill="#3776AB" />
    <path d="M51 88c15 0 14-7 14-7l0-7H50v-2h24s10-1 10-15-9-14-9-14h-5v7c0 8-7 8-7 8H49s-7 0-7 7v13s-1 13 9 13zm5-6c-2 0-3-1-3-3s1-3 3-3 3 1 3 3-1 3-3 3z" fill="#FFD43B" />
  </svg>
);

export default function TechStack() {
  const technologies = [
    { name: 'React', desc: 'UI Library', icon: ReactIcon, badge: 'Frontend' },
    { name: 'Next.js 15', desc: 'Fullstack App', icon: NextIcon, badge: 'Framework' },
    { name: 'TypeScript', desc: 'Type-Safe Code', icon: TypeScriptIcon, badge: 'Language' },
    { name: 'Tailwind CSS', desc: 'Modern Styling', icon: TailwindIcon, badge: 'CSS' },
    { name: 'Node.js', desc: 'Backend Engine', icon: NodeIcon, badge: 'Backend' },
    { name: 'PostgreSQL', desc: 'Relational DB', icon: PostgresIcon, badge: 'Database' },
    { name: 'Vite', desc: 'Blazing Fast', icon: ViteIcon, badge: 'Bundler' },
    { name: 'Supabase', desc: 'Realtime BaaS', icon: SupabaseIcon, badge: 'Cloud' },
    { name: 'Docker', desc: 'Containers', icon: DockerIcon, badge: 'DevOps' },
    { name: 'Figma', desc: 'UI/UX Design', icon: FigmaIcon, badge: 'Design' },
    { name: 'JavaScript', desc: 'Web Standards', icon: JSIcon, badge: 'Core' },
    { name: 'Python', desc: 'Automation & AI', icon: PythonIcon, badge: 'Data & AI' },
  ];

  // Duplicated list for seamless infinite carousel loop
  const carouselItems = [...technologies, ...technologies];

  return (
    <section className="py-10 sm:py-12 bg-transparent relative">
      {/* Soft Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-40 bg-emerald-200/25 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="max-w-7xl mx-auto px-5 lg:px-8 text-center space-y-4 mb-10">
        
        {/* Section Header Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-hairline text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>TECH STACK KELAS DUNIA</span>
        </div>

        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display">
          Teknologi yang Kami Gunakan
        </h2>

        <p className="text-sm sm:text-base text-[#0F172A]/70 max-w-2xl mx-auto leading-relaxed">
          Website modern dibangun menggunakan teknologi terbaik agar cepat, aman, scalable, dan mudah dikembangkan.
        </p>
      </div>

      {/* 1 Baris Carousel Otomatis (Infinite Auto-scroll Marquee Slider) */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex items-center gap-4 sm:gap-6 py-2 select-none">
          {carouselItems.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={`${tech.name}-${index}`}
                className="soft-card px-5 py-3.5 rounded-2xl flex items-center gap-3.5 shrink-0 hover:-translate-y-1 hover:border-emerald-500/60 hover:shadow-md transition-all duration-200 cursor-pointer group bg-white/95"
              >
                {/* Tech Icon */}
                <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Icon />
                </div>

                {/* Tech Details */}
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#0F172A] group-hover:text-emerald-700 transition-colors font-display">
                      {tech.name}
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60">
                      {tech.badge}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#0F172A]/50 block">
                    {tech.desc}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Speed & Performance Callout Indicator */}
      <div className="mt-8 flex items-center justify-center gap-4 text-xs text-[#0F172A]/60">
        <span className="flex items-center gap-1.5 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Arsitektur Modern &amp; Bebas Ketergantungan Template Lambat
        </span>
      </div>

    </section>
  );
}
