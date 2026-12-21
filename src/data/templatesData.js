/**
 * ============================================================================
 * PANDUAN PENGELOLAAN TEMPLATE (GROW WITH CODE)
 * ============================================================================
 * Anda cukup mengubah atau menambahkan objek di bawah ini.
 * 
 * Untuk menambahkan link website demo:
 * 1. Buka file ini (src/data/templatesData.js)
 * 2. Masukkan URL website Anda pada kolom `demoUrl`
 *    Contoh: demoUrl: 'https://www.codestory.web.id/'
 * 3. Simpan file. Link akan otomatis:
 *    - Ditampilkan pada tombol "Live Demo ↗" di kartu template.
 *    - Dimuat di dalam jendela preview interaktif (Desktop/Tablet/Mobile).
 *    - Memiliki tombol langsung untuk membuka demo di tab baru browser.
 * ============================================================================
 */

export const TEMPLATE_CATEGORIES = [
  'Semua',
  'Landing Page / UMKM',
  'Company Profile',
  'Rental Mobil',
  'Catering',
  'AC & Service AC',
];

export const TEMPLATES = [
  {
    id: 'aurelia-executive',
    title: 'Aurelia Executive — Luxury Car Rental',
    category: 'Landing Page / UMKM',
    niche: 'Rental Mobil',
    tag: 'Demo Tersedia',
    tagColor: 'bg-emerald-500 text-white font-bold',
    description: 'Website rental mobil mewah dan layanan chauffeur eksekutif premium untuk kebutuhan bisnis, bandara, dan pernikahan.',
    idealFor: 'Rental Mobil Mewah, Layanan Chauffeur VIP & Transportasi Eksekutif',
    tech: ['React', 'Tailwind CSS', 'Vite', 'WhatsApp Booking'],
    speed: '99/100',
    pages: 'Landing Page Siap Pakai',
    features: [
      'Showcase Armada Premium (S-Class, Alphard, Lexus LM)',
      'Desain Gelap Elegan & Mewah Berkelas Eksekutif',
      'Tombol Reservasi Cepat Langsung ke WhatsApp',
      'Tampilan Responsif Optimal di Desktop & Mobile',
      'Performa Loading Cepat & SEO Friendly',
    ],
    accentColor: '#0F172A',
    previewBadge: 'Luxury Rental',
    demoUrl: 'https://aurelia-executive.vercel.app/',
    summaryText: 'Tampilan eksklusif yang meningkatkan kepercayaan klien korporat dan VIP untuk memesan armada mewah Anda.'
  },
  {
    id: 'veloprime-rental',
    title: 'VeloPrime — Modern Car Rental',
    category: 'Landing Page / UMKM',
    niche: 'Rental Mobil',
    tag: 'Demo Tersedia',
    tagColor: 'bg-emerald-500 text-white font-bold',
    description: 'Template rental mobil modern dengan katalog armada lengkap mulai dari City Car, MPV, SUV, hingga Electric Vehicle.',
    idealFor: 'Usaha Rental Mobil Harian, Sewa Mobil Lepas Kunci & Tour Travel',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Fleet Filter'],
    speed: '99/100',
    pages: 'Landing Page Siap Pakai',
    features: [
      'Katalog Armada Lengkap dengan Kategori & Tarif Jelas',
      'Alur Booking Mudah & Cepat via WhatsApp',
      'Informasi Syarat Sewa & Keunggulan Layanan Transparan',
      'Desain Modern, Bersih & Mobile-First',
      'Optimasi Kecepatan Tinggi untuk Konversi Maksimal',
    ],
    accentColor: '#059669',
    previewBadge: 'Car Rental',
    demoUrl: 'https://rentalveloprime.vercel.app/',
    summaryText: 'Memudahkan calon penyewa memilih unit mobil yang sesuai dan langsung melakukan pemesanan dalam hitungan detik.'
  },
  {
    id: 'aurelia-culinary',
    title: 'Aurelia Culinary — Bespoke Catering',
    category: 'Landing Page / UMKM',
    niche: 'Catering',
    tag: 'Demo Tersedia',
    tagColor: 'bg-amber-500 text-slate-950 font-bold',
    description: 'Website catering mewah untuk pernikahan, acara korporat, gala dinner, dan private dining dengan presentasi elegan.',
    idealFor: 'Wedding Catering, Fine Dining Catering & Corporate Event',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Gallery Menu'],
    speed: '99/100',
    pages: 'Landing Page Siap Pakai',
    features: [
      'Presentasi Menu & Paket Catering Berkelas Premium',
      'Galeri Hidangan & Setup Acara yang Menggugah Selera',
      'Formulir Konsultasi Acara & Pemesanan via WhatsApp',
      'Nuansa Visual Dark Luxury yang Kuat & Elegan',
      'Responsif Sempurna di Semua Ukuran Layar',
    ],
    accentColor: '#B45309',
    previewBadge: 'Luxury Catering',
    demoUrl: 'https://cateringaureliaculinery.vercel.app/',
    summaryText: 'Desain mewah dan berwibawa untuk menarik klien acara pernikahan eksklusif dan jamuan korporat skala besar.'
  },
  {
    id: 'rasakini-catering',
    title: 'RasaKini Catering — Fresh & Modern',
    category: 'Landing Page / UMKM',
    niche: 'Catering',
    tag: 'Demo Tersedia',
    tagColor: 'bg-emerald-500 text-white font-bold',
    description: 'Template catering modern dengan tampilan segar untuk layanan nasi box, prasmanan, wedding, dan corporate catering.',
    idealFor: 'Catering Harian, Nasi Box, Prasmanan & Catering Kantor',
    tech: ['React', 'Tailwind CSS', 'Vite', 'WhatsApp Order'],
    speed: '99/100',
    pages: 'Landing Page Siap Pakai',
    features: [
      'Daftar Paket Nasi Box, Prasmanan & Acara Spesial',
      'Tombol Pesan Mudah Langsung Terhubung ke WhatsApp',
      'Highlight Bahan Segar, Higienis & Testimoni Pelanggan',
      'Tata Letak Cerah, Segar & Mudah Dinavigasi',
      'Optimasi SEO Lokal untuk Menjangkau Pelanggan Sekitar',
    ],
    accentColor: '#10B981',
    previewBadge: 'Modern Catering',
    demoUrl: 'https://cateringrasakini.vercel.app/',
    summaryText: 'Tampilan segar dan ramah yang mempermudah pelanggan membandingkan paket menu dan langsung memesan via WhatsApp.'
  },
  {
    id: 'sajirasa-catering',
    title: 'Saji Rasa Catering — Elegan & Otentik',
    category: 'Landing Page / UMKM',
    niche: 'Catering',
    tag: 'Demo Tersedia',
    tagColor: 'bg-orange-500 text-white font-bold',
    description: 'Website catering profesional untuk harian, prasmanan, nasi box, pernikahan, corporate meeting, dan acara keluarga.',
    idealFor: 'Catering Rumahan, Prasmanan Pernikahan & Acara Keluarga',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Menu Showcase'],
    speed: '99/100',
    pages: 'Landing Page Siap Pakai',
    features: [
      'Showcase Menu Nusantara & Paket Prasmanan Lengkap',
      'Informasi Layanan Pengiriman Tepat Waktu & Higienis',
      'Integrasi Pemesanan Cepat & Konsultasi Menu WhatsApp',
      'Desain Hangat, Elegan & Menggugah Selera',
      'Ringan dan Cepat Diakses dari Smartphone',
    ],
    accentColor: '#EA580C',
    previewBadge: 'Authentic Catering',
    demoUrl: 'https://catering-saji-rasa.vercel.app/',
    summaryText: 'Membangun kepercayaan calon pelanggan dengan tampilan menu yang rapi, harga transparan, dan alur pesan praktis.'
  },
  {
    id: 'aerocool-hvac',
    title: 'AeroCool HVAC — Jasa & Service AC',
    category: 'Landing Page / UMKM',
    niche: 'AC & Service AC',
    tag: 'Demo Tersedia',
    tagColor: 'bg-sky-500 text-white font-bold',
    description: 'Solusi website lengkap untuk jasa pemasangan, perawatan, cuci AC, dan perbaikan AC rumah maupun komersial.',
    idealFor: 'Jasa Service AC, Cuci AC, Instalasi HVAC & Maintenance Gedung',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Booking WhatsApp'],
    speed: '99/100',
    pages: 'Landing Page Siap Pakai',
    features: [
      'Daftar Layanan Cuci AC, Isi Freon, Bongkar Pasang & Perbaikan',
      'Estimasi Harga Jasa Transparan & Garansi Pengerjaan',
      'Tombol Booking Teknisi Cepat Langsung ke WhatsApp',
      'Tampilan Bersih, Profesional & Terpercaya',
      'Siap Tampil Optimal di Pencarian Lokal & Mobile',
    ],
    accentColor: '#0284C7',
    previewBadge: 'HVAC & Service AC',
    demoUrl: 'https://aero-cool-nine.vercel.app/',
    summaryText: 'Memudahkan pelanggan rumah tangga maupun kantor untuk langsung memesan teknisi AC terpercaya dari smartphone.'
  },
  {
    id: 'nexora-corporate',
    title: 'Nexora — Luxury Corporate Group',
    category: 'Company Profile',
    tag: 'Demo Tersedia',
    tagColor: 'bg-emerald-500 text-white font-bold',
    description: 'Website company profile mewah untuk grup korporasi multi-sektor yang menghadirkan solusi bisnis, rekayasa, dan teknologi.',
    idealFor: 'Grup Korporasi, Holding Company, Kontraktor & Konsultan Enterprise',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Corporate UI'],
    speed: '99/100',
    pages: 'Multi-Section Company Profile',
    features: [
      'Profil Perusahaan, Visi Misi & Struktur Bisnis Korporat',
      'Showcase Sektor Layanan & Kemitraan Strategis',
      'Desain Eksekutif Berwibawa dengan Tipografi Modern',
      'Formulir Kontak & Konsultasi Bisnis Terintegrasi',
      'Responsif Optimal di Desktop, Tablet & Mobile',
    ],
    accentColor: '#0F172A',
    previewBadge: 'Company Profile',
    demoUrl: 'https://company-profile-nexora-lyart.vercel.app/',
    summaryText: 'Membangun citra korporasi yang berkelas, kredibel, dan meyakinkan di mata investor maupun mitra bisnis.'
  },
  {
    id: 'teknova-corporate',
    title: 'Teknova — Tech & Digital Solutions',
    category: 'Company Profile',
    tag: 'Demo Tersedia',
    tagColor: 'bg-emerald-500 text-white font-bold',
    description: 'Template company profile modern untuk perusahaan teknologi, software house, AI, cloud computing, dan transformasi digital.',
    idealFor: 'Perusahaan IT, Software House, Agensi Digital & Startup Teknologi',
    tech: ['React', 'Tailwind CSS', 'Vite', 'Modern Tech UI'],
    speed: '99/100',
    pages: 'Multi-Section Company Profile',
    features: [
      'Showcase Layanan Software, AI, Cloud & Cybersecurity',
      'Tampilan Futuristik, Bersih & High-Tech',
      'Bagian Portofolio Solusi & Keunggulan Teknologi',
      'Integrasi Tombol Konsultasi Proyek & WhatsApp',
      'Performa Loading Cepat & SEO Friendly',
    ],
    accentColor: '#0EA5E9',
    previewBadge: 'Tech Corporate',
    demoUrl: 'https://company-profile-teknova.vercel.app/',
    summaryText: 'Menampilkan kapabilitas teknologi perusahaan Anda secara modern dan meyakinkan bagi calon klien enterprise.'
  },
];
