import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Copy,
  Check,
  ShieldCheck,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    service: 'Jasa Pembuatan Website',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('hello@growwithcode.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const generateWhatsAppLink = () => {
    const text = encodeURIComponent(
      `Halo Grow With Code!\n` +
        `Saya ingin konsultasi proyek:\n\n` +
        `👤 Nama: ${formData.name || 'Calon Klien'}\n` +
        `💼 Layanan: ${formData.service}\n` +
        `📱 Kontak: ${formData.contact || '-'}\n` +
        `📝 Pesan: ${formData.message || 'Ingin konsultasi mengenai pembuatan website / aplikasi.'}`
    );
    return `https://wa.me/6285774911229?text=${text}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      contact: '',
      service: 'Jasa Pembuatan Website',
      message: '',
    });
    setIsSubmitted(false);
  };

  return (
    <section id="kontak" className="py-12 lg:py-16 bg-[#EEF5F1] relative">
      <div className="max-w-6xl mx-auto px-5 lg:px-8">
        {/* Clean Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-hairline text-emerald-800 text-xs font-semibold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>KONTAK KAMI</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight font-display">
            Mari Bangun Sesuatu yang{' '}
            <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 bg-clip-text text-transparent">
              Hebat Bersama
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#0F172A]/70 leading-relaxed font-normal">
            Punya ide proyek, pertanyaan, atau butuh estimasi biaya? Diskusikan langsung dengan tim Grow With Code secara gratis.
          </p>
        </div>

        {/* 2-Column Aligned Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch text-left">
          {/* Left Column: Tidy & Modern Form */}
          <div className="lg:col-span-7 soft-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            {isSubmitted ? (
              <div className="py-12 my-auto text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-2xl font-bold text-[#0F172A] font-display">
                    Pesan Berhasil Terkirim!
                  </h3>
                  <p className="text-sm text-[#0F172A]/70 max-w-sm mx-auto leading-relaxed">
                    Terima kasih, <strong className="text-[#0F172A]">{formData.name || 'Anda'}</strong>. Tim kami akan segera meninjau pesan Anda dan merespons dalam waktu 1x24 jam.
                  </p>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={generateWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Lanjut ke WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white hover:bg-emerald-50 text-emerald-800 text-xs sm:text-sm font-semibold border border-hairline transition-colors cursor-pointer"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col h-full justify-between space-y-5">
                <div className="space-y-5">
                  {/* Form Header */}
                  <div className="pb-4 border-b border-emerald-950/5 flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-[#0F172A] font-display">
                        Kirim Pesan Singkat
                      </h3>
                      <p className="text-xs text-[#0F172A]/60 mt-0.5">
                        Isi formulir di bawah ini, tim kami akan merespons secepatnya.
                      </p>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/60">
                      Gratis Konsultasi
                    </span>
                  </div>

                  {/* Name & Contact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#0F172A]/80 mb-1.5"
                      >
                        Nama Lengkap <span className="text-emerald-600">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full h-11 px-3.5 rounded-xl border border-emerald-900/10 bg-white/95 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-info"
                        className="block text-xs font-semibold text-[#0F172A]/80 mb-1.5"
                      >
                        WhatsApp / Email <span className="text-emerald-600">*</span>
                      </label>
                      <input
                        id="contact-info"
                        type="text"
                        required
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        placeholder="0812-xxxx / budi@email.com"
                        className="w-full h-11 px-3.5 rounded-xl border border-emerald-900/10 bg-white/95 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Service Dropdown */}
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-semibold text-[#0F172A]/80 mb-1.5"
                    >
                      Layanan yang Dibutuhkan
                    </label>
                    <div className="relative">
                      <select
                        id="contact-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full h-11 pl-3.5 pr-10 rounded-xl border border-emerald-900/10 bg-white/95 text-sm text-[#0F172A] appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all cursor-pointer"
                      >
                        <option value="Jasa Pembuatan Website">
                          Jasa Pembuatan Website (Company Profile / UMKM)
                        </option>
                        <option value="Landing Page & Startup">
                          Landing Page &amp; Startup Site
                        </option>
                        <option value="Web App Custom">
                          Jasa Pembuatan Web App Custom (SaaS / Dashboard)
                        </option>
                        <option value="Sistem Kustom / ERP">
                          Pengembangan Sistem Kustom / ERP
                        </option>
                        <option value="Katalog Template">
                          Pemesanan Template Siap Pakai
                        </option>
                        <option value="Konsultasi Umum">Konsultasi Umum Lainnya</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#0F172A]/50 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#0F172A]/80 mb-1.5"
                    >
                      Ceritakan Kebutuhan Proyek Anda <span className="text-emerald-600">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows="4"
                      required
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tuliskan gambaran fitur yang diinginkan, target waktu peluncuran, atau referensi website..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-emerald-900/10 bg-white/95 text-sm text-[#0F172A] placeholder:text-[#0F172A]/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                    />
                  </div>
                </div>

                {/* Submit & Direct WA Buttons */}
                <div className="pt-2 space-y-2.5">
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:flex-1 h-11 px-6 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm shadow-emerald-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <span>Mengirim...</span>
                      ) : (
                        <>
                          <span>Kirim Pesan</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>

                    <a
                      href={generateWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto h-11 px-5 rounded-xl text-xs sm:text-sm font-semibold text-emerald-800 bg-white hover:bg-emerald-50/80 border border-emerald-900/10 hover:border-emerald-400 transition-colors flex items-center justify-center gap-2 shadow-2xs"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                      <span>Chat WhatsApp</span>
                    </a>
                  </div>

                  <p className="text-center text-[11px] text-[#0F172A]/50">
                    Respon cepat &lt; 24 jam kerja • Bebas biaya konsultasi awal
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Clean Contact Details & Guarantees */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {/* Quick Contact Card */}
            <div className="soft-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-950/5">
                <h4 className="text-sm font-bold text-[#0F172A] font-display">
                  Hubungi Langsung
                </h4>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Online Hari Ini</span>
                </div>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/6285774911229?text=Halo%20Grow%20With%20Code,%20saya%20ingin%20konsultasi%20pembuatan%20website"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-white border border-hairline hover:border-emerald-400 hover:bg-emerald-50/30 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-[#0F172A]/50 font-medium">WhatsApp</p>
                      <p className="font-bold text-[#0F172A] group-hover:text-emerald-700 transition-colors">
                        +62 857-7491-1229
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-600 transition-transform group-hover:translate-x-0.5" />
                </a>

                {/* Email with copy */}
                <div className="p-3.5 rounded-2xl bg-white border border-hairline flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] text-[#0F172A]/50 font-medium">Email Resmi</p>
                      <p className="font-bold text-[#0F172A]">hello@growwithcode.com</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-1.5 text-xs text-emerald-700 hover:bg-emerald-100/60 rounded-lg border border-emerald-200 transition-colors flex items-center gap-1 cursor-pointer"
                    title="Salin email"
                  >
                    {emailCopied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="p-3.5 rounded-2xl bg-white border border-hairline flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-[#0F172A]/50 font-medium">Lokasi</p>
                    <p className="font-bold text-[#0F172A]">Jakarta, Indonesia</p>
                    <p className="text-[10px] text-[#0F172A]/50">
                      Meeting online (Zoom/GMeet) &amp; tatap muka
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simple Guarantee Box */}
            <div className="soft-card rounded-3xl p-6 space-y-3 bg-white/75">
              <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Jaminan Layanan Grow With Code</span>
              </h5>
              <ul className="space-y-2 text-xs text-[#0F172A]/75">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Konsultasi awal 100% bebas biaya &amp; tanpa komitmen</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Estimasi biaya &amp; proposal transparan dalam 1x24 jam</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Kerahasiaan ide &amp; data Anda dijamin penuh (NDA Ready)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
