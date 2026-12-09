import React, { useState } from 'react';
import SectionDecor from './SectionDecor';
import { Sparkles, Plus, Minus, MessageCircle, ArrowRight } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      num: '01',
      q: 'Berapa lama proses pembuatan website atau web app?',
      a: 'Rata-rata 1–4 minggu tergantung pada ruang lingkup dan kompleksitas fitur. Untuk Paket Starter atau Landing Page dengan materi siap, website biasanya selesai dalam 5–10 hari kerja.',
    },
    {
      num: '02',
      q: 'Apakah bisa revisi desain jika belum sesuai?',
      a: 'Bisa! Kami menyediakan tahap approval desain di Figma sebelum masuk tahap coding. Anda mendapatkan jatah revisi desain hingga tampilan benar-benar sesuai dengan konsep brand Anda.',
    },
    {
      num: '03',
      q: 'Apakah website sudah termasuk hosting & domain?',
      a: 'Ya, seluruh paket pembuatan website di Grow With Code sudah mencakup gratis nama domain (.com atau .id) selama 1 tahun penuh, cloud server hosting SSD super cepat, dan sertifikat keamanan SSL HTTPS.',
    },
    {
      num: '04',
      q: 'Bagaimana dengan maintenance setelah website launching?',
      a: 'Kami memberikan garansi purna jual dan maintenance berkala (monitoring uptime server, backup rutin database, dan perbaikan bug secara gratis) selama periode paket aktif.',
    },
    {
      num: '05',
      q: 'Apakah bisa integrasi dengan sistem yang sudah ada?',
      a: 'Tentu bisa. Kami berpengalaman mengintegrasikan website dan web app dengan payment gateway (Midtrans, Xendit), WhatsApp Business API, sistem CRM, sistem inventaris internal, dan Google Analytics.',
    },
    {
      num: '06',
      q: 'Bagaimana metode dan termin pembayaran proyek?',
      a: 'Pembayaran dilakukan secara bertahap (termin) untuk kenyamanan Anda: DP (Down Payment) sebesar 50% di awal proyek, dan pelunasan 50% setelah sistem selesai diuji serta siap ditayangkan.',
    },
  ];

  return (
    <section id="faq" className="py-12 lg:py-16 bg-transparent relative">
      <SectionDecor variant="right" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start text-left">
          {/* Left Column: Editorial Heading + Quick Help Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-hairline text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>FAQ LENGKAP</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight font-display leading-[1.15]">
              Pertanyaan yang Sering{' '}
              <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 bg-clip-text text-transparent">
                Ditanyakan
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[#0F172A]/70 leading-relaxed font-normal">
              Jawaban transparan seputar proses pengerjaan, revisi desain, garansi teknis, dan sistem pembayaran di Grow With Code.
            </p>

            {/* Quick Help Card */}
            <div className="soft-card rounded-2xl p-5 sm:p-6 space-y-3.5 bg-white/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F172A] font-display">
                    Masih ada pertanyaan khusus?
                  </h3>
                  <p className="text-xs text-[#0F172A]/60">
                    Tim kami siap membantu menjelaskan solusi terbaik.
                  </p>
                </div>
              </div>

              <a
                href="https://wa.me/6285774911229?text=Halo%20Grow%20With%20Code,%20saya%20ingin%20bertanya%20mengenai%20jasa%20pembuatan%20website"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-all"
              >
                <span>Tanya Langsung via WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Elegant Numbered Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openIdx === i;
              return (
                <div
                  key={faq.num}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'bg-white border-emerald-500/35 shadow-md shadow-emerald-950/5'
                      : 'bg-white/70 border-hairline hover:bg-white hover:border-emerald-300/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full p-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg transition-colors shrink-0 ${
                          isOpen
                            ? 'bg-emerald-600 text-white'
                            : 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100'
                        }`}
                      >
                        {faq.num}
                      </span>
                      <span
                        className={`text-sm sm:text-base font-bold font-display transition-colors ${
                          isOpen
                            ? 'text-emerald-800'
                            : 'text-[#0F172A] group-hover:text-emerald-700'
                        }`}
                      >
                        {faq.q}
                      </span>
                    </div>

                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-[#0F172A]/60 group-hover:bg-emerald-50 group-hover:text-emerald-600'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pl-[4.25rem] text-xs sm:text-sm text-[#0F172A]/75 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
