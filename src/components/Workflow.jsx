import React from 'react';
import SectionDecor from './SectionDecor';
import {
  Sparkles,
  MessageSquareCode,
  Palette,
  Code2,
  Rocket,
  CheckCircle2,
  Clock,
} from 'lucide-react';

export default function Workflow() {
  const steps = [
    {
      num: '01',
      icon: MessageSquareCode,
      duration: 'Hari 1–2',
      title: 'Konsultasi & Riset',
      desc: 'Diskusi mendalam mengenai kebutuhan bisnis, target audiens, serta arsitektur fitur yang paling efektif.',
      output: 'Blueprint & Estimasi Jelas',
    },
    {
      num: '02',
      icon: Palette,
      duration: 'Hari 3–5',
      title: 'Desain UI/UX Eksklusif',
      desc: 'Pembuatan wireframe dan prototipe interaktif di Figma hingga tampilannya 100% sesuai identitas brand Anda.',
      output: 'Prototipe Interaktif Figma',
    },
    {
      num: '03',
      icon: Code2,
      duration: 'Minggu 2–3',
      title: 'Development & Testing',
      desc: 'Pengkodean menggunakan stack modern (React, Next.js, Tailwind) dengan clean code, cepat, dan aman.',
      output: 'Link Staging Live Preview',
    },
    {
      num: '04',
      icon: Rocket,
      duration: 'Siap Tayang',
      title: 'Launch & Serah Terima',
      desc: 'Deployment ke cloud server, konfigurasi domain & SSL, optimasi SEO, serta panduan penggunaan admin.',
      output: 'Website Live & Garansi Support',
    },
  ];

  return (
    <section className="py-12 lg:py-16 bg-transparent relative">
      <SectionDecor variant="right" showRings />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-hairline text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>ALUR KERJA TRANSPARAN</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Dari Ide Menjadi Produk{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 bg-clip-text text-transparent">
              Siap Pakai
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#0F172A]/70 leading-relaxed font-normal">
            Anda selalu tahu di tahap mana proyek berada, lengkap dengan pembaruan progress berkala dan target yang terukur.
          </p>
        </div>

        {/* Connected Pipeline Wrapper */}
        <div className="relative">
          {/* Desktop Connecting Line Behind Cards */}
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-emerald-200 via-emerald-400 to-teal-300 opacity-70 pointer-events-none"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch relative z-10">
            {steps.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.num}
                  className="group soft-card rounded-3xl p-6 flex flex-col justify-between hover:-translate-y-1.5 hover:shadow-xl hover:border-emerald-400/40 transition-all duration-300 text-left relative overflow-hidden"
                >
                  <div>
                    {/* Top Row: Step Number Pill & Duration */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="inline-flex items-center gap-2">
                        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 text-white text-xs font-extrabold font-display flex items-center justify-center shadow-sm shadow-emerald-600/25">
                          {st.num}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800/70">
                          Tahap {st.num}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">
                        <Clock className="w-3 h-3" />
                        {st.duration}
                      </span>
                    </div>

                    {/* Icon Box */}
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mb-4 group-hover:from-emerald-600 group-hover:to-teal-600 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-lg font-bold text-[#0F172A] font-display mb-2 group-hover:text-emerald-800 transition-colors">
                      {st.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#0F172A]/70 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>

                  {/* Bottom Deliverable Tag */}
                  <div className="mt-5 pt-4 border-t border-emerald-950/5">
                    <div className="flex items-center gap-2 bg-emerald-50/70 group-hover:bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-100/80 text-[11px] font-semibold text-emerald-800 transition-colors">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{st.output}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
