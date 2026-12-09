import React from 'react';
import SectionDecor from './SectionDecor';
import { 
  Zap, 
  Palette, 
  Search, 
  ShieldCheck, 
  Users2, 
  Headphones, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function About({ onOpenConsultation }) {
  const reasons = [
    {
      icon: Zap,
      title: 'Cepat & Ringan',
      desc: 'Optimasi Core Web Vitals dari awal pengerjaan — memastikan waktu muat di bawah 1 detik tanpa lag.',
      tag: 'PageSpeed 95+',
    },
    {
      icon: Palette,
      title: 'Desain Custom & Eksklusif',
      desc: 'Setiap antarmuka dirancang khusus sesuai karakter brand Anda, bukan desain generik yang pasaran.',
      tag: 'Figma to Code',
    },
    {
      icon: Search,
      title: 'SEO Ready',
      desc: 'Struktur data semantik, OpenGraph, sitemap XML, dan indeks cepat agar mudah ditemukan di Google.',
      tag: 'Google Index',
    },
    {
      icon: ShieldCheck,
      title: 'Aman & Stabil',
      desc: 'Sertifikat SSL HTTPS, proteksi server terenkripsi, backup berkala, dan monitoring kestabilan sistem.',
      tag: 'Enterprise Safe',
    },
    {
      icon: Users2,
      title: 'Tim Berpengalaman',
      desc: 'Software engineer dan desainer yang telah menangani lebih dari 100+ produk digital di Indonesia.',
      tag: 'Fullstack Pros',
    },
    {
      icon: Headphones,
      title: 'Support Lanjutan Handal',
      desc: 'Kami tidak menghilang setelah website tayang. Garansi revisi bug dan panduan pengelolaan penuh.',
      tag: 'Purna Jual',
    },
  ];

  return (
    <section id="tentang" className="py-12 lg:py-16 bg-transparent relative">
      <SectionDecor variant="left" showRings />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-hairline text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>MENGAPA MEMILIH KAMI</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Alasan Klien Tetap Memilih Grow With Code
          </h2>

          <p className="text-base sm:text-lg text-[#0F172A]/70 leading-relaxed font-normal">
            Kami menggabungkan desain premium, engineering yang rapi, dan alur kerja yang transparan untuk memastikan bisnis Anda tumbuh maksimal.
          </p>
        </div>

        {/* 6 Bento Grid Soft-Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="soft-card rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1.5 hover:border-emerald-500/50 hover:shadow-xl transition-all duration-300 text-left group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100/60 px-2.5 py-0.5 rounded-full border border-emerald-200/50">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-emerald-700 transition-colors font-display mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#0F172A]/70 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-emerald-950/5 flex items-center text-xs font-semibold text-emerald-700 group-hover:text-emerald-800">
                  <span>Standar Kualitas Teruji</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Impact Philosophy Banner */}
        <div className="mt-14 rounded-3xl soft-card p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1.5 max-w-2xl">
            <h4 className="text-lg font-bold text-[#0F172A] font-display">
              Bukan Sekadar Baris Kode, Tapi Solusi Nyata untuk Bisnis Anda
            </h4>
            <p className="text-sm text-[#0F172A]/70">
              Setiap website yang kami rilis melewati uji performa, kelayakan mobile, dan pengujian keamanan sebelum diserahkan kepada Anda.
            </p>
          </div>

          <button
            onClick={() => onOpenConsultation('Konsultasi Kualitas Website')}
            className="shrink-0 rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-emerald-700 transition-all cursor-pointer active:scale-95"
          >
            Konsultasi dengan Engineer
          </button>
        </div>

      </div>
    </section>
  );
}
