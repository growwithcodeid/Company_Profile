import React from 'react';
import SectionDecor from './SectionDecor';
import { 
  ShoppingBag, 
  Rocket, 
  Building2, 
  GraduationCap, 
  Users, 
  UserCheck, 
  ArrowRight, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function Services({ onSelectService }) {
  const serviceList = [
    {
      id: 'umkm',
      icon: ShoppingBag,
      title: 'Website UMKM',
      description: 'Landing page & katalog produk yang dirancang khusus untuk memikat calon pembeli dan menaikkan konversi WhatsApp.',
      features: ['Katalog Produk Interaktif', 'Checkout Cepat WhatsApp', 'Desain Ramah HP', 'Google Maps Toko'],
      tag: 'Paling Diminati',
    },
    {
      id: 'startup',
      icon: Rocket,
      title: 'Website Startup',
      description: 'Marketing site modern berkecepatan tinggi, siap diintegrasikan dengan sistem analytics dan iterasi tim produk.',
      features: ['Arsitektur Next.js Modern', 'Kalkulator Fitur / Pricing', 'Integrasi API & CRM', 'Lighthouse 98+'],
      tag: 'Scale-Ready',
    },
    {
      id: 'perusahaan',
      icon: Building2,
      title: 'Website Perusahaan',
      description: 'Company profile korporat yang berwibawa dengan dukungan multi-bahasa, profil direksi, dan CMS pengelolaan konten mudah.',
      features: ['Multi-bahasa ID & EN', 'Galeri Portofolio Proyek', 'CMS Berita & Artikel', 'Sistem Form Penawaran'],
      tag: 'Corporate Grade',
    },
    {
      id: 'sekolah',
      icon: GraduationCap,
      title: 'Website Sekolah & Kampus',
      description: 'Profil institusi pendidikan terpercaya, modul PPDB online, kalender akademik, dan portal pengumuman siswa.',
      features: ['Sistem Informasi PPDB', 'Data Guru & Ekstrakurikuler', 'Portal Berita & Prestasi', 'Download Dokumen'],
      tag: 'Edukasi',
    },
    {
      id: 'organisasi',
      icon: Users,
      title: 'Website Organisasi & NGO',
      description: 'Portal komunitas, yayasan, atau organisasi nirlaba dengan halaman dokumentasi kegiatan dan transparansi program.',
      features: ['Agenda Acara & Event', 'Galeri Dokumentasi Sosial', 'Pendaftaran Anggota', 'Integrasi Form Donasi'],
      tag: 'Non-Profit',
    },
    {
      id: 'personal',
      icon: UserCheck,
      title: 'Personal Branding',
      description: 'Portfolio eksklusif untuk profesional, konsultan, kreator, dan dokter yang ingin tampil terdepan di Google.',
      features: ['Showcase Portofolio Karya', 'Curriculum Vitae Digital', 'Link Tree / Sosmed Hub', 'Form Konsultasi Privat'],
      tag: 'Eksklusif',
    },
  ];

  return (
    <section id="layanan" className="py-12 lg:py-16 bg-transparent relative">
      <SectionDecor variant="right" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-hairline text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>SOLUSI TERBAIK</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Solusi Website untuk Setiap Kebutuhan
          </h2>

          <p className="text-base sm:text-lg text-[#0F172A]/70 leading-relaxed font-normal">
            Dari yang sederhana hingga sistem kompleks — kami tangani ujung ke ujung secara profesional dan bergaransi.
          </p>
        </div>

        {/* 6 Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {serviceList.map((srv) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                className="soft-card rounded-3xl p-7 flex flex-col justify-between hover:-translate-y-1.5 hover:border-emerald-500/50 hover:shadow-xl transition-all duration-300 text-left group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 shadow-2xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100/60 px-2.5 py-0.5 rounded-full border border-emerald-200/50">
                      {srv.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] group-hover:text-emerald-700 transition-colors font-display mb-2">
                    {srv.title}
                  </h3>

                  <p className="text-sm text-[#0F172A]/70 leading-relaxed mb-5">
                    {srv.description}
                  </p>

                  {/* Checklist features */}
                  <div className="space-y-2 pt-2 border-t border-emerald-950/5 mb-6">
                    {srv.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-[#0F172A]/80 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectService(`Layanan: ${srv.title}`)}
                  className="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-emerald-700 bg-emerald-50/80 hover:bg-emerald-600 hover:text-white border border-emerald-200/80 group-hover:border-emerald-600 transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Konsultasikan Kebutuhan Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
