import React from 'react';
import SectionDecor from './SectionDecor';
import {
  Star,
  Sparkles,
  Quote,
  Rocket,
  HeartHandshake,
  TrendingUp,
  Headphones,
  CheckCircle2,
} from 'lucide-react';

export default function StatsAndReviews() {
  const stats = [
    {
      icon: Rocket,
      value: '150+',
      label: 'Proyek Selesai',
      sub: 'Website & Web App Live',
      badge: 'Terus Bertumbuh',
      progress: '95%',
    },
    {
      icon: HeartHandshake,
      value: '99%',
      label: 'Klien Puas',
      sub: 'Tingkat Rekomendasi Tinggi',
      badge: 'Rating 4.9 / 5.0',
      progress: '99%',
    },
    {
      icon: TrendingUp,
      value: '2.5x',
      label: 'Lonjakan Trafik',
      sub: 'Rata-rata Kenaikan Konversi',
      badge: 'SEO & Speed Optimal',
      progress: '88%',
    },
    {
      icon: Headphones,
      value: '24/7',
      label: 'Dukungan Teknis',
      sub: 'Respon Cepat & Solutif',
      badge: 'Support Prioritas',
      progress: '100%',
    },
  ];

  const reviews = [
    {
      initials: 'RP',
      name: 'Rian Pratama',
      role: 'Founder & CEO, Nimbus Cloud',
      content:
        'Grow With Code berhasil mengubah landing page kami menjadi sangat cepat dan profesional. Skor Google PageSpeed kami mencapai 99, dan konversi registrasi naik drastis sejak minggu pertama!',
      rating: 5,
    },
    {
      initials: 'SW',
      name: 'Sarah Wijaya',
      role: 'Owner, Kopi Kenari Artisan',
      content:
        'Komunikasi tim sangat responsif dan desainnya benar-benar sesuai dengan konsep visual brand kopi kami. Pesanan online via WhatsApp meningkat pesat!',
      rating: 5,
    },
    {
      initials: 'HM',
      name: 'Drs. H. Mulyadi',
      role: 'Kepala Sekolah, SMA Cendekia',
      content:
        'Sistem PPDB online dan portal akademik yang dibangun sangat rapi, mudah digunakan oleh staf kami, dan stabil saat diakses ribuan calon siswa sekaligus.',
      rating: 5,
    },
  ];

  return (
    <section className="py-12 lg:py-16 bg-transparent relative">
      <SectionDecor variant="left" showRings />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-hairline text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>REKAM JEJAK TERBUKTI</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Bukti Nyata{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 bg-clip-text text-transparent">
              Kepercayaan Klien
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#0F172A]/70 leading-relaxed font-normal">
            Lebih dari sekadar janji—berikut capaian yang kami bangun bersama ratusan pemilik bisnis, UMKM, dan startup di Indonesia.
          </p>
        </div>

        {/* Refined Soft-Glass Impact Banner */}
        <div className="relative rounded-3xl bg-white/85 backdrop-blur-xl p-6 sm:p-8 lg:p-10 border border-emerald-900/10 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.06)] mb-14 overflow-hidden">
          {/* Whisper-Soft Ambient Emerald Tint */}
          <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-teal-400/10 blur-3xl" />

          {/* Top Benchmark Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-emerald-950/5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F172A]/80">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Pencapaian Grow With Code</span>
            </div>
            <span className="text-xs font-semibold bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-full text-emerald-700">
              Partner Pertumbuhan Bisnis Digital
            </span>
          </div>

          {/* 4 Business Impact Glass Cards */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <div
                  key={i}
                  className="group rounded-2xl bg-[#F8FCFA] hover:bg-white border border-emerald-900/8 hover:border-emerald-500/35 p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 text-left flex flex-col justify-between hover:shadow-lg hover:shadow-emerald-950/5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white group-hover:border-transparent transition-all duration-300 shadow-2xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50/90 border border-emerald-200/60 px-2.5 py-1 rounded-full">
                        {s.badge}
                      </span>
                    </div>

                    <div className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-emerald-700 bg-clip-text text-transparent">
                      {s.value}
                    </div>

                    <div className="text-sm sm:text-base font-bold text-[#0F172A] mt-1.5 font-display">
                      {s.label}
                    </div>
                    <p className="text-xs text-[#0F172A]/65 mt-1.5 leading-relaxed">
                      {s.sub}
                    </p>
                  </div>

                  {/* Thin Minimalist Emerald Accent Bar */}
                  <div className="mt-5 pt-3 border-t border-emerald-950/5">
                    <div className="h-1 w-full rounded-full bg-emerald-950/5 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500"
                        style={{ width: s.progress }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Apa kata klien kami */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Apa kata klien kami
          </h3>
          <p className="text-sm sm:text-base text-[#0F172A]/70 leading-relaxed">
            Pengalaman nyata para pelaku usaha dan korporasi yang bertumbuh bersama Grow With Code.
          </p>
        </div>

        {/* Testimonials 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="soft-card p-6 sm:p-7 rounded-3xl flex flex-col justify-between text-left hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-emerald-600/20" />
                </div>

                <p className="text-sm text-[#0F172A]/80 leading-relaxed">
                  &ldquo;{rev.content}&rdquo;
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-emerald-950/5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-teal-600 text-white text-xs font-bold flex items-center justify-center shrink-0 shadow-xs">
                    {rev.initials}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A] font-display">
                      {rev.name}
                    </h4>
                    <p className="text-xs text-[#0F172A]/60 mt-0.5">{rev.role}</p>
                  </div>
                </div>
                <span
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200/60 shrink-0"
                  title="Klien Terverifikasi"
                >
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Verified</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
