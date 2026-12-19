import React from 'react';
import SectionDecor from './SectionDecor';
import { Check, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Pricing({ onSelectPlan }) {
  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      target: 'Cocok untuk personal & UMKM baru',
      pricePrefix: 'Mulai',
      price: '500K',
      unit: '/proyek',
      popular: false,
      features: [
        '1 - 2 halaman sesuai template yang ada',
        'Desain responsif mobile & desktop',
        'Kustomisasi teks, foto, logo & warna brand',
        'Integrasi tombol WhatsApp langsung',
        'Optimasi SEO dasar Google',
        'Waktu pengerjaan cepat 1 - 3 hari kerja',
        'Garansi perbaikan bug 1 bulan',
      ],
      ctaText: 'Pilih Starter',
      ctaStyle: 'bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300',
    },
    {
      id: 'business',
      name: 'Business',
      target: 'Cocok untuk bisnis berkembang & startup',
      price: '5.5jt',
      unit: '/proyek',
      popular: true, // Highlighted like CodeStory
      badge: 'Paling Populer',
      features: [
        'Up to 10 halaman + CMS kelola konten',
        'Desain custom eksklusif Figma to Code',
        'Gratis domain & cloud hosting kencang 1 tahun',
        'Integrasi API & form penawaran interaktif',
        'Optimasi Core Web Vitals (Speed 95+)',
        'Waktu pengerjaan 2 - 3 minggu',
        'Prioritas support & panduan 3 bulan',
      ],
      ctaText: 'Pilih Business',
      ctaStyle: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/30 font-bold',
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      target: 'Cocok untuk perusahaan & sistem kompleks',
      price: '12jt+',
      unit: '/proyek',
      popular: false,
      features: [
        'Halaman tanpa batas (unlimited scope)',
        'Arsitektur backend / database custom',
        'Multi-bahasa & hak akses peran pengguna',
        'Integrasi payment gateway & API pihak ketiga',
        'Dedicated Project Manager & Software Engineer',
        'Audit keamanan & pengujian performa tinggi',
        'Full source code & transfer hak cipta 100%',
      ],
      ctaText: 'Konsultasi Enterprise',
      ctaStyle: 'bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300',
    },
  ];

  return (
    <section id="harga" className="py-12 lg:py-16 bg-transparent relative">
      <SectionDecor variant="center" showRings />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-hairline text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>INVESTASI TRANSPARAN</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Pilih paket yang sesuai bisnismu
          </h2>

          <p className="text-base sm:text-lg text-[#0F172A]/70 leading-relaxed font-normal">
            Semua paket sudah termasuk konsultasi, desain, development, dan launching tanpa biaya tersembunyi.
          </p>
        </div>

        {/* 3 Pricing Soft-Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 text-left ${
                plan.popular
                  ? 'soft-card border-2 border-emerald-500 shadow-2xl shadow-emerald-600/15 ring-4 ring-emerald-500/10 scale-100 lg:-translate-y-2'
                  : 'soft-card'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-200" />
                    {plan.badge}
                  </span>
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="pb-6 border-b border-emerald-950/5">
                  <h3 className="text-2xl font-bold text-[#0F172A] font-display">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#0F172A]/60 font-medium">
                    {plan.target}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    {plan.pricePrefix && (
                      <span className="text-xs font-semibold text-[#0F172A]/60 mr-0.5">
                        {plan.pricePrefix}
                      </span>
                    )}
                    <span className="text-sm text-[#0F172A]/60">Rp</span>
                    <span className="text-4xl font-extrabold text-[#0F172A] tracking-tight font-display">
                      {plan.price}
                    </span>
                    <span className="text-sm text-[#0F172A]/50 font-medium">
                      {plan.unit}
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="py-6 space-y-3.5 text-sm text-[#0F172A]/80">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <div className="p-0.5 rounded-full bg-emerald-100 text-emerald-600 shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs sm:text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-6 border-t border-emerald-950/5">
                <button
                  onClick={() => onSelectPlan(`Paket ${plan.name} (${plan.price})`)}
                  className={`w-full py-3.5 px-6 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-200 active:scale-95 cursor-pointer ${plan.ctaStyle}`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-center text-[11px] text-[#0F172A]/50 mt-2.5">
                  ✓ Konsultasi gratis sebelum pengerjaan
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Custom Guarantee Banner */}
        <div className="mt-14 rounded-3xl soft-card p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-[#0F172A] font-display">
                Punya Kebutuhan Spesifik di Luar Paket?
              </h4>
              <p className="text-sm text-[#0F172A]/70">
                Kami siap membuatkan proposal penawaran khusus sesuai kebutuhan sistem dan anggaran Anda.
              </p>
            </div>
          </div>

          <button
            onClick={() => onSelectPlan('Paket Kustom Khusus')}
            className="shrink-0 rounded-full border border-hairline bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] hover:text-emerald-700 hover:border-emerald-500 transition-all cursor-pointer shadow-2xs"
          >
            Diskusikan Kebutuhan Anda
          </button>
        </div>

      </div>
    </section>
  );
}
