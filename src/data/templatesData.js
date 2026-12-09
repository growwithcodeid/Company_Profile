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
  'Landing Page',
  'Company Profile',
  'Toko Online',
  'Dashboard & Admin',
  'Portfolio & Kreatif',
];

export const TEMPLATES = [
  {
    id: 'codestory-landing',
    title: 'CodeStory Landing Page',
    category: 'Landing Page',
    tag: 'Demo Tersedia',
    tagColor: 'bg-emerald-500 text-white font-bold',
    description: 'Template landing page modern, berkecepatan tinggi, dan berkonversi tinggi untuk personal brand, agency, dan produk digital.',
    idealFor: 'Landing Page Promosi, Software House, Agency & Digital Creator',
    tech: ['React', 'Tailwind CSS', 'Vite', 'SEO Fast'],
    speed: '100/100',
    pages: 'Landing Page Siap Pakai',
    features: [
      'Struktur Headline & Copywriting Menjual',
      'Desain Responsif untuk Semua Layar Smartphone',
      'Integrasi Tombol WhatsApp & Form Registrasi',
      'Animasi Transisi Halus & Ringan',
      'Optimasi Kecepatan Loading di Bawah 1 Detik',
    ],
    accentColor: '#10B981',
    previewBadge: 'Live Demo Available',
    // Masukkan link demo website Anda di sini:
    demoUrl: 'https://www.codestory.web.id/',
    summaryText: 'Lihat langsung website demo aslinya pada link di atas atau uji tampilannya melalui tombol live preview.'
  },
  {
    id: 'apex-corporate',
    title: 'Apex Corporate',
    category: 'Company Profile',
    tag: 'Best Seller',
    tagColor: 'bg-emerald-600 text-white',
    description: 'Template company profile elegan dan berwibawa untuk korporasi, kontraktor, dan konsultan profesional.',
    idealFor: 'Holding Company, Konsultan Bisnis, Konstruksi & Manufaktur',
    tech: ['React', 'Tailwind CSS', 'Vite', 'SEO Optimized'],
    speed: '99/100',
    pages: '6 Halaman Siap Pakai',
    features: [
      'Struktur Company Profile Resmi & Profil Manajemen',
      'Galeri Portofolio Proyek dengan Filter',
      'Formulir Permintaan Penawaran (RFQ)',
      'Dukungan Multi-bahasa (ID / EN)',
      'Optimasi SEO Google PageSpeed 95+',
    ],
    accentColor: '#059669',
    previewBadge: 'Corporate Pro',
    // Masukkan link demo website Anda di sini:
    demoUrl: 'https://www.codestory.web.id/',
    summaryText: 'Desain bersih dan terstruktur yang memancarkan kredibilitas tinggi bagi calon investor dan rekanan bisnis enterprise.'
  },
  {
    id: 'zenith-store',
    title: 'Zenith E-Commerce Store',
    category: 'Toko Online',
    tag: 'Populer',
    tagColor: 'bg-amber-500 text-slate-950 font-bold',
    description: 'Toko online modern berkecepatan tinggi dengan sistem katalog produk, keranjang belanja, dan integrasi WhatsApp.',
    idealFor: 'Fashion Brand, Toko Skincare, Gadget & Retail UMKM',
    tech: ['React', 'Tailwind', 'Midtrans Ready', 'RajaOngkir'],
    speed: '98/100',
    pages: '8 Halaman Siap Pakai',
    features: [
      'Katalog Produk Dinamis dengan Varian & Filter',
      'Sistem Keranjang Belanja & Direct WhatsApp Checkout',
      'Perhitungan Estimasi Ongkir Otomatis',
      'Banner Promo & Countdown Flash Sale',
      'Desain Mobile-First untuk Pembeli Smartphone',
    ],
    accentColor: '#10B981',
    previewBadge: 'Storefront',
    // Masukkan link demo website Anda di sini:
    demoUrl: 'https://www.codestory.web.id/',
    summaryText: 'Tingkatkan konversi penjualan online dengan antarmuka belanja yang super mulus tanpa lag di smartphone.'
  },
  {
    id: 'quantum-admin',
    title: 'Quantum Admin & Analytics Dashboard',
    category: 'Dashboard & Admin',
    tag: 'Enterprise',
    tagColor: 'bg-slate-800 text-white',
    description: 'Dashboard admin komprehensif dengan analitik real-time, manajemen pengguna, dan modul pelaporan keuangan lengkap.',
    idealFor: 'Back-office Perusahaan, Sistem Inventaris, SaaS Admin & CRM',
    tech: ['React', 'Tailwind', 'Chart.js / SVG', 'REST Ready'],
    speed: '97/100',
    pages: '12 Template View',
    features: [
      'Dukungan Mode Gelap (Dark Mode) & Terang',
      '15+ Widget Grafik Statistik & Penjualan Interaktif',
      'Tabel Data dengan Fitur Filter, Sort, & Pagination',
      'Manajemen Hak Akses Pengguna (Role Permission)',
      'Ekspor Laporan ke Format Excel dan PDF',
    ],
    accentColor: '#0EA5E9',
    previewBadge: 'Admin Suite',
    // Masukkan link demo website Anda di sini:
    demoUrl: '#',
    summaryText: 'Template kontrol panel siap integrasi API backend yang mempercepat pengerjaan sistem internal perusahaan hingga 70%.'
  },
  {
    id: 'crave-bistro',
    title: 'Crave Bistro & Culinary Hub',
    category: 'Company Profile',
    tag: 'Siap Pakai',
    tagColor: 'bg-orange-500 text-white',
    description: 'Website restoran, cafe, dan coffee shop dengan menu digital interaktif, sistem reservasi meja, dan lokasi cabang.',
    idealFor: 'Restoran, Coffee Shop, Bakery, Lounge & Cloud Kitchen',
    tech: ['React', 'Tailwind', 'QR Menu', 'Google Maps API'],
    speed: '99/100',
    pages: '5 Halaman Siap Pakai',
    features: [
      'Daftar Menu Makanan & Minuman Digital Berfoto HD',
      'Formulir Reservasi Meja Online Langsung ke WhatsApp',
      'Integrasi Peta Lokasi Google Maps & Waze',
      'Highlight Menu Favorit & Review Pelanggan',
      'Link Pesan Antar (GrabFood / GoFood / ShopeeFood)',
    ],
    accentColor: '#EA580C',
    previewBadge: 'F&B Digital',
    // Masukkan link demo website Anda di sini:
    demoUrl: '#',
    summaryText: 'Tampilan estetik dan menggugah selera yang mempermudah pelanggan melihat menu, reservasi, dan menemukan gerai Anda.'
  },
  {
    id: 'medikacare',
    title: 'MedikaCare Clinic & Health',
    category: 'Company Profile',
    tag: 'Healthcare',
    tagColor: 'bg-teal-600 text-white',
    description: 'Template website terpercaya untuk klinik kesehatan, dokter spesialis, dental care, dan fasilitas medis modern.',
    idealFor: 'Klinik Pratama, Dokter Gigi, Apotek, Laboratorium & Optik',
    tech: ['React', 'Tailwind', 'Booking Flow', 'HIPAA Ready UI'],
    speed: '98/100',
    pages: '6 Halaman Siap Pakai',
    features: [
      'Jadwal Praktek Dokter & Kalender Reservasi Pasien',
      'Daftar Layanan Medis, Paket MCU, & Biaya Transparan',
      'Formulir Pendaftaran Pasien Baru Online',
      'Fitur FAQ & Tanya Jawab Kesehatan Singkat',
      'Tombol Darurat Ambulans / Kontak Cepat IGD',
    ],
    accentColor: '#0D9488',
    previewBadge: 'Healthcare',
    // Masukkan link demo website Anda di sini:
    demoUrl: '#',
    summaryText: 'Nuansa profesional dan ramah yang membangun rasa aman serta kenyamanan bagi pasien dalam menjadwalkan kunjungan medis.'
  },
  {
    id: 'kreatif-portfolio',
    title: 'Kreatif Studio & Portofolio',
    category: 'Portfolio & Kreatif',
    tag: 'Minimalis',
    tagColor: 'bg-zinc-800 text-white',
    description: 'Portofolio visual dengan grid foto modern, case study interaktif, dan tipografi berani untuk memamerkan karya terbaik.',
    idealFor: 'Fotografer, Desainer UI/UX, Arsitek, Videografer & Agency',
    tech: ['React', 'Tailwind', 'Masonry Grid', 'Lightbox'],
    speed: '99/100',
    pages: '4 Halaman Siap Pakai',
    features: [
      'Filterable Masonry Grid Karya Foto & Desain',
      'Halaman Detail Case Study Berformat Editorial',
      'Pop-up Modal Lightbox Tampilan Gambar Resolusi Penuh',
      'Bio Kreator, Daftar Klien & Penghargaan (Awards)',
      'Formulir Kontak Kolaborasi Proyek',
    ],
    accentColor: '#18181B',
    previewBadge: 'Creative Portfolio',
    // Masukkan link demo website Anda di sini:
    demoUrl: '#',
    summaryText: 'Fokus penuh pada kualitas karya Anda dengan desain minimalis elegan yang memikat calon klien dan brand ternama.'
  },
  {
    id: 'edusmart-academy',
    title: 'EduSmart Course & Academy',
    category: 'Landing Page',
    tag: 'Edukasi',
    tagColor: 'bg-emerald-600 text-white',
    description: 'Landing page edukasi untuk kursus online, bootcamp coding, bimbel privat, dan webinar profesional.',
    idealFor: 'Lembaga Pelatihan, Bimbel, Mentor Kursus & Bootcamp',
    tech: ['React', 'Tailwind', 'Curriculum Accordion', 'Payment Gate'],
    speed: '98/100',
    pages: '5 Halaman Siap Pakai',
    features: [
      'Silabus & Kurikulum Pembelajaran Interaktif (Accordion)',
      'Profil Instruktur & Testimonial Alumni yang Sudah Bekerja',
      'Hitung Mundur Pendaftaran Batch Berikutnya',
      'Integrasi Formulir Pendaftaran Siswa Baru',
      'Fasilitas Sertifikat & FAQ Lengkap',
    ],
    accentColor: '#059669',
    previewBadge: 'EdTech Academy',
    // Masukkan link demo website Anda di sini:
    demoUrl: '#',
    summaryText: 'Struktur konversi edukatif yang membimbing calon peserta dari rasa penasaran hingga mendaftar program kursus Anda.'
  },
];
