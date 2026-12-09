import React from 'react';
import {
  Laptop,
  ShoppingCart,
  MonitorSmartphone,
  CloudUpload,
  Settings,
  Check,
} from 'lucide-react';

export default function Hero({ onStartProject }) {
  const scrollToSection = (e, hash) => {
    e.preventDefault();
    const element = document.querySelector(hash);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const growthBars = [
    { height: '24%' },
    { height: '32%' },
    { height: '42%' },
    { height: '52%' },
    { height: '64%' },
    { height: '76%' },
    { height: '88%' },
    { height: '100%' },
  ];

  return (
    <section
      id="home"
      className="relative pt-24 lg:pt-32 pb-12 lg:pb-16 bg-gradient-to-b from-white/80 via-[#F8FCFA]/70 to-transparent overflow-hidden"
    >
      {/* Subtle Square Grid Pattern (Fades from right to left like reference) */}
      <div className="absolute inset-0 grid-pattern opacity-80 [mask-image:radial-gradient(ellipse_at_75%_50%,black_30%,transparent_80%)] pointer-events-none" />

      {/* Soft Ambient Emerald Glow Behind Right Visual */}
      <div
        className="pointer-events-none absolute top-1/2 right-[8%] -translate-y-1/2 w-[480px] h-[480px] rounded-full blur-[110px] opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(16,185,129,0.45), transparent 70%)',
        }}
      />

      {/* Seamless Bottom Fade into Unified Canvas */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#EEF5F1]" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-12 gap-12 lg:gap-8 items-center text-left">
        {/* Left Column: Headline, Subheadline, Pill CTAs & Partner Proof */}
        <div className="lg:col-span-6 animate-fade-in-up">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-[#0F172A] leading-[1.12] tracking-tight font-display">
            Transformasikan{' '}
            <span className="text-emerald-500">Bisnis Anda</span> dengan Website{' '}
            <span className="text-emerald-600">&amp; Web App</span> Custom
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl">
            Jasa pembuatan website, web app, dan sistem kustom profesional yang cepat, aman, dan siap tingkatkan skala usaha Anda. Kami coding, Anda tumbuh.
          </p>

          {/* Pill CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 px-8 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_-6px_rgba(16,185,129,0.55)] hover:shadow-[0_14px_30px_-6px_rgba(16,185,129,0.7)] hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer active:scale-95"
            >
              Mulai Proyek
            </button>

            <a
              href="#layanan"
              onClick={(e) => scrollToSection(e, '#layanan')}
              className="inline-flex items-center justify-center rounded-full border border-emerald-600/50 bg-white/80 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 hover:border-emerald-600 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              Lihat Layanan Kami
            </a>
          </div>

          {/* Minimalist Social Proof & Monochrome Partner Icons */}
          <div className="mt-12 space-y-4">
            <p className="text-sm font-medium text-[#475569]">
              Telah dipercaya oleh <strong className="text-[#0F172A]">100+</strong> bisnis &amp; startup
            </p>

            <div className="flex flex-wrap items-center gap-5 text-slate-400">
              {/* Partner / Platform Badge 1 */}
              <svg className="w-6 h-6 hover:text-slate-600 transition-colors" viewBox="0 0 24 24" fill="currentColor" aria-label="Partner Tech 1">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.79-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
              </svg>
              {/* Partner / Platform Badge 2 */}
              <svg className="w-6 h-6 hover:text-slate-600 transition-colors" viewBox="0 0 24 24" fill="currentColor" aria-label="Partner Tech 2">
                <path d="M3 5l5.5 14h2.2l3.3-8.4L17.3 19h2.2L21 5h-2.4l-1.3 8.8L14 5h-2l-3.3 8.8L7.4 5H3z" />
              </svg>
              {/* Partner / Platform Badge 3 (React-like) */}
              <svg className="w-6 h-6 hover:text-slate-600 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-label="Partner Tech 3">
                <circle cx="12" cy="12" r="2" fill="currentColor" />
                <ellipse cx="12" cy="12" rx="9" ry="3.8" />
                <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
              </svg>
              {/* Partner / Platform Badge 4 */}
              <svg className="w-5 h-5 hover:text-slate-600 transition-colors" viewBox="0 0 24 24" fill="currentColor" aria-label="Partner Tech 4">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
              </svg>
              {/* Partner / Platform Badge 5 */}
              <svg className="w-6 h-6 hover:text-slate-600 transition-colors" viewBox="0 0 24 24" fill="currentColor" aria-label="Partner Tech 5">
                <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm4.6 7.3l-1.5 7.2c-.1.5-.4.7-.9.4l-2.5-1.8-1.2 1.1c-.1.1-.3.3-.6.3l.2-2.6 4.7-4.2c.2-.2 0-.3-.3-.1L8.7 13.3l-2.5-.8c-.5-.2-.5-.5.1-.8l9.7-3.7c.5-.2.9.1.6.8z" />
              </svg>
              {/* Partner / Platform Badge 6 */}
              <svg className="w-6 h-6 hover:text-slate-600 transition-colors" viewBox="0 0 24 24" fill="currentColor" aria-label="Partner Tech 6">
                <path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm4 3v6h2v-2h2l2 2h2.5l-2.3-2.5A2.5 2.5 0 0013 9H8zm2 2h3a.5.5 0 010 1h-3v-1z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Code Editor + Growth Chart + Floating Tech Badges */}
        <div className="lg:col-span-6 relative animate-fade-in-up animate-delay-200">
          <div className="relative mx-auto max-w-[540px] py-10 px-4 sm:px-8">
            
            {/* Secondary Decorative Emerald Arrows Behind Window */}
            <svg
              className="pointer-events-none absolute -right-2 top-6 w-28 h-52 text-emerald-700/20 hidden sm:block"
              viewBox="0 0 100 180"
              fill="none"
            >
              <path
                d="M15 160 Q 55 120, 72 40"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path d="M52 50 L75 20 L90 56 Z" fill="currentColor" />
            </svg>

            {/* Main Tilted Dark Code & Growth Window */}
            <div className="relative z-10 rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#0F1E2E] to-[#064E3B] p-4 sm:p-5 border border-emerald-400/25 shadow-[0_25px_60px_-15px_rgba(6,78,59,0.45)] transform -rotate-2 hover:rotate-0 transition-transform duration-500">
              {/* macOS Dots Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[10px] font-mono text-emerald-300/70">
                  grow-engine.tsx
                </span>
              </div>

              {/* Inner Window Content */}
              <div className="mt-4 grid grid-cols-12 gap-3 sm:gap-4 items-end">
                {/* Left Sidebar Tree */}
                <div className="col-span-4 space-y-2.5 bg-white/5 rounded-xl p-3 border border-white/5 self-stretch">
                  <div className="h-2 w-3/4 rounded bg-emerald-400/40" />
                  <div className="space-y-1.5 pt-1">
                    <div className="h-1.5 w-full rounded bg-slate-500/40" />
                    <div className="h-1.5 w-5/6 rounded bg-slate-500/30" />
                    <div className="h-1.5 w-4/6 rounded bg-emerald-400/50" />
                    <div className="h-1.5 w-full rounded bg-slate-500/30" />
                    <div className="h-1.5 w-3/4 rounded bg-slate-500/30" />
                    <div className="h-1.5 w-5/6 rounded bg-teal-400/40" />
                    <div className="h-1.5 w-2/3 rounded bg-slate-500/30" />
                  </div>
                </div>

                {/* Right Code + Bar Chart */}
                <div className="col-span-8 space-y-4">
                  {/* Syntax Highlighted Code Snippet Lines */}
                  <div className="bg-slate-950/60 rounded-xl p-3 border border-white/5 font-mono text-[10px] space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="h-1.5 w-8 rounded bg-amber-400/80" />
                      <span className="h-1.5 w-16 rounded bg-emerald-400/80" />
                      <span className="h-1.5 w-10 rounded bg-slate-400/50" />
                    </div>
                    <div className="flex items-center gap-2 pl-3">
                      <span className="h-1.5 w-12 rounded bg-teal-400/80" />
                      <span className="h-1.5 w-20 rounded bg-rose-400/70" />
                    </div>
                    <div className="flex items-center gap-2 pl-3">
                      <span className="h-1.5 w-14 rounded bg-emerald-300/80" />
                      <span className="h-1.5 w-12 rounded bg-sky-400/70" />
                    </div>
                  </div>

                  {/* Ascending Glowing Emerald Bar Chart */}
                  <div className="relative h-36 sm:h-44 flex items-end gap-1.5 sm:gap-2 px-1 pt-4">
                    {growthBars.map((bar, idx) => (
                      <div
                        key={idx}
                        className="flex-1 rounded-t-md bg-gradient-to-t from-emerald-600 via-emerald-400 to-teal-300 shadow-[0_0_16px_rgba(16,185,129,0.45)] transition-all duration-500 hover:brightness-110"
                        style={{ height: bar.height }}
                      />
                    ))}

                    {/* Sweeping Upward Growth Arrow Overlay */}
                    <svg
                      className="pointer-events-none absolute -top-10 -right-8 w-[110%] h-[125%] overflow-visible"
                      viewBox="0 0 260 180"
                      fill="none"
                    >
                      <defs>
                        <linearGradient id="arrowSweep" x1="0" y1="1" x2="1" y2="0">
                          <stop offset="0%" stopColor="#10B981" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#34D399" stopOpacity="1" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 10 155 Q 140 135, 225 22"
                        stroke="url(#arrowSweep)"
                        strokeWidth="8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 200 22 L 236 6 L 234 45 Z"
                        fill="#34D399"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* FLOATING BADGES AROUND THE WINDOW */}
            {/* Top-Left: Laptop / Website */}
            <div className="absolute top-2 left-2 sm:left-6 z-20 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-emerald-100 hover:-translate-y-1 transition-transform">
              <Laptop className="w-7 h-7 text-emerald-600 stroke-[1.75]" />
            </div>

            {/* Top-Center: E-commerce Cart */}
            <div className="absolute -top-2 left-1/3 z-20 bg-white/95 backdrop-blur-md p-2.5 rounded-2xl shadow-md border border-emerald-100 hover:-translate-y-1 transition-transform">
              <ShoppingCart className="w-6 h-6 text-emerald-600 stroke-[1.75]" />
            </div>

            {/* Top-Right: Python Badge */}
            <div className="absolute top-2 right-12 sm:right-20 z-20 bg-white/95 backdrop-blur-md p-2.5 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform">
              <svg className="w-7 h-7" viewBox="0 0 24 24" aria-label="Python">
                <path
                  fill="#3776AB"
                  d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9l.01 2h4.3v.6H6s-2.9-.3-2.9 4.2 2.5 4.4 2.5 4.4h1.5v-2.1s-.1-2.5 2.5-2.5h4.2s2.4 0 2.4-2.3V4.4S16.5 2 11.9 2zm-2.3 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
                />
                <path
                  fill="#FFD43B"
                  d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9l-.01-2H12v-.6h6s2.9.3 2.9-4.2-2.5-4.4-2.5-4.4h-1.5V11s.1 2.5-2.5 2.5h-4.2s-2.4 0-2.4 2.3v3.8S7.5 22 12.1 22zm2.3-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
                />
              </svg>
            </div>

            {/* Far Top-Right: Cloud Icon */}
            <div className="absolute top-12 -right-1 sm:right-2 z-20 hidden sm:flex bg-white/90 backdrop-blur-md p-2 rounded-xl shadow-sm border border-emerald-100">
              <CloudUpload className="w-5 h-5 text-emerald-500" />
            </div>

            {/* Mid-Left: JavaScript Yellow Badge */}
            <div className="absolute top-1/3 -left-1 sm:left-0 z-20 bg-white/95 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-amber-100 hover:-translate-y-1 transition-transform">
              <div className="w-8 h-8 rounded-lg bg-[#F7DF1E] flex items-end justify-end p-1 font-extrabold text-xs text-slate-900 leading-none">
                JS
              </div>
            </div>

            {/* Bottom-Left: Responsive Web App */}
            <div className="absolute bottom-14 -left-1 sm:left-1 z-20 bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-slate-100 hover:-translate-y-1 transition-transform">
              <MonitorSmartphone className="w-6 h-6 text-slate-700 stroke-[1.75]" />
            </div>

            {/* Bottom-Center: Cloud Upload & Gear Automation */}
            <div className="absolute -bottom-1 left-1/3 z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-lg border border-emerald-100 flex items-center gap-2 hover:-translate-y-1 transition-transform">
              <CloudUpload className="w-6 h-6 text-emerald-600" />
              <Settings className="w-5 h-5 text-teal-600 animate-spin" style={{ animationDuration: '9s' }} />
            </div>

            {/* Right-Mid: Live Status Pill */}
            <div className="absolute top-1/2 -right-2 sm:-right-4 z-20 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-lg border border-emerald-100 flex items-center gap-2 hover:scale-105 transition-transform">
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
              <span className="text-xs font-bold text-[#0F172A]">Live</span>
            </div>

            {/* Bottom-Right: HTML5 Badge + Checkmark */}
            <div className="absolute bottom-2 right-2 sm:right-6 z-20 bg-white/95 backdrop-blur-md p-2.5 rounded-2xl shadow-lg border border-orange-100 flex items-center gap-1.5 hover:-translate-y-1 transition-transform">
              <svg className="w-7 h-7" viewBox="0 0 24 24" aria-label="HTML5">
                <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
                <path fill="#EF652A" d="M12 3.5v17l5.9-1.6L19.3 3.5H12z" />
                <path fill="#FFFFFF" d="M12 10.5H8.6l-.2-2.2H12V6.1H6.2l.6 6.6H12v-2.2zm0 5.7l-2.5-.7-.2-1.8H7.1l.3 3.5 4.6 1.3v-2.3z" />
                <path fill="#EBEBEB" d="M12 10.5v2.2h3.1l-.3 3.3-2.8.7v2.3l4.6-1.3.7-7.2H12zm0-4.4v2.2h5.6l.2-2.2H12z" />
              </svg>
              <span className="w-5 h-5 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                <Check className="w-3 h-3 stroke-[3]" />
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
