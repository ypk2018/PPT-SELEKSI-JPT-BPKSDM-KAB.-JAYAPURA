export interface SlideData {
  id: number;
  category: string;
  title: string;
  subtitle?: string;
  type: 'cover' | 'content' | 'table' | 'cards' | 'grid' | 'conclusion';
  content?: string[];
  tableHeaders?: string[];
  tableRows?: string[][];
  cards?: { title: string; desc: string; iconName?: string; highlight?: string }[];
  speakerNotes: string;
}

export const slides: SlideData[] = [
  {
    id: 1,
    category: "SELEKSI JABATAN PIMPINAN TINGGI PRATAMA (JPTP)",
    title: "TRANSFORMASI MANAJEMEN APARATUR SIPIL NEGARA",
    subtitle: "Berbasis Sistem Merit dan Pengembangan Kompetensi untuk Mewujudkan Birokrasi yang Profesional, Berintegritas, dan Berkinerja Tinggi di Kabupaten Jayapura",
    type: "cover",
    speakerNotes: "Selamat pagi/siang kepada Tim Penguji Pansel JPTP Kabupaten Jayapura. Saya Maikel Paul Wally, S.Pd., M.Pd., Kepala Sekolah yang hari ini memaparkan gagasan strategis sebagai calon Kepala BKPSDM Kabupaten Jayapura Tahun 2026. Makalah ini berfokus pada transformasi manajemen ASN menuju birokrasi berkelas dunia yang berbasis sistem merit dan kearifan lokal Kenambai Umbai.",
    content: [
      "Pemerintah Kabupaten Jayapura · Provinsi Papua · Tahun 2026",
      "Disusun oleh: MAIKEL PAUL WALLY, S.Pd., M.Pd (NIP: 19781223 200312 1 006)"
    ]
  },
  {
    id: 2,
    category: "BAB I · PENDAHULUAN",
    title: "Urgensi dan Kedudukan Strategis Jabatan Kepala BKPSDM",
    subtitle: "BKPSDM bukan sekadar unit administrasi rutin, melainkan mitra strategis SDM Pemerintah Kabupaten Jayapura.",
    type: "cards",
    cards: [
      {
        title: "1. Penyelenggaraan Pemerintahan",
        desc: "Merancang arsitektur manajemen ASN yang transparan, akuntabel, dan bebas intervensi politik non-prosedural sesuai UU No. 20 Tahun 2023 tentang ASN (Penerapan Sistem Merit Penuh)."
      },
      {
        title: "2. Pelaksanaan Pembangunan",
        desc: "Kualitas infrastruktur, pendidikan, dan kesehatan bergantung pada profesionalisme ASN. Memastikan prinsip 'Right man on the right place at the right time'."
      },
      {
        title: "3. Pembinaan Kemasyarakatan",
        desc: "Menjembatani kebijakan nasional, implementasi Otsus Papua (UU No. 2 Tahun 2021), serta mengikat keharmonisan aparatur dalam falsafah lokal Kenambai Umbai."
      }
    ],
    speakerNotes: "Jabatan Kepala BKPSDM memegang posisi sentral dalam 3 pilar: Penyelenggaraan Pemerintahan yang berbasis merit, Pelaksanaan Pembangunan daerah yang efektif, serta Pembinaan Kemasyarakatan yang menyatu dengan falsafah Kenambai Umbai dan Otonomi Khusus Papua."
  },
  {
    id: 3,
    category: "BAB I · ANALISIS FAKTUAL",
    title: "Permasalahan Penyelenggaraan Tupoksi BKPSDM",
    subtitle: "Identifikasi komprehensif 6 tantangan mendasar yang menghambat birokrasi profesional di Kabupaten Jayapura.",
    type: "grid",
    cards: [
      { title: "01. Sistem Merit Belum Optimal", desc: "Penilaian KASN/PANRB masih menunjukkan kelemahan pada perencanaan karir, promosi, dan mutasi yang belum sepenuhnya berbasis rekam jejak objektif." },
      { title: "02. Kelemahan Pemetaan Talenta", desc: "Belum tersedianya instrumen Talent Management System berbasis 9-Box Matrix yang valid untuk pengisian JPT dan Jabatan Administrator." },
      { title: "03. Ketimpangan Distribusi Pegawai", desc: "Konsentrasi ASN di pusat (Sentani), sementara wilayah 3T (Airu, Kaureh, Yapsi, Raveni Rara) mengalami krisis guru, nakes, dan tenaga pelaksana." },
      { title: "04. Kesenjangan Kompetensi & AKD", desc: "Diklat sering bersifat formalitas tanpa Analisis Kebutuhan Diklat (TNA) yang presisi, khususnya alokasi akselerasi bagi Pegawai Orang Asli Papua (OAP)." },
      { title: "05. Kinerja Belum Terhubung IKU", desc: "Penilaian Sasaran Kinerja Pegawai (SKP) cenderung administratif dan belum terintegrasi tegas dengan Indikator Kinerja Utama (IKU) dan TPP." },
      { title: "06. Keterbatasan Digitalisasi HR", desc: "Layanan kenaikan pangkat, pensiun, dan mutasi masih diwarnai proses manual serta kendala infrastruktur jaringan di distrik terluar." }
    ],
    speakerNotes: "Analisis situasi faktual menunjukkan 6 masalah utama: dari merit system yang belum optimal, belum adanya 9-box talent matrix, ketimpangan pegawai di wilayah 3T, kesenjangan TNA diklat, SKP yang belum terhubung IKU, hingga keterbatasan digitalisasi kepegawaian."
  },
  {
    id: 4,
    category: "BAB II · PEMIKIRAN STRATEGIS",
    title: "Visi Daerah & Langkah Konkret Kepemimpinan",
    subtitle: "Visi: 'Mewujudkan Kabupaten Jayapura yang Berkualitas, Sejahtera, dan Berbudaya'",
    type: "cards",
    cards: [
      {
        title: "A. Konsolidasi Organisasi",
        desc: "Membangun internal BKPSDM yang kredibel, bebas KKN, transparan, dan berbasis layanan digital terpadu."
      },
      {
        title: "B. Afirmasi & Kesetaraan OAP",
        desc: "Mentransformasi potensi Aparatur SDM Orang Asli Papua melalui Talent Acceleration Program agar mampu bersaing adil dalam sistem merit."
      },
      {
        title: "C. Perubahan Budaya Kerja BerAKHLAK",
        desc: "Menginternalisasi Core Values BerAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif) diselaraskan falsafah Kenambai Umbai."
      }
    ],
    speakerNotes: "Transformasi ini tegak lurus dengan Visi Kabupaten Jayapura yang Berkualitas, Sejahtera, dan Berbudaya. Langkah konkret meliputi konsolidasi internal BKPSDM, program afirmasi OAP, dan internalisasi nilai BerAKHLAK dengan semangat Kenambai Umbai."
  },
  {
    id: 5,
    category: "BAB II · TARGET KINERJA",
    title: "Indikator Tujuan Strategis BKPSDM (3–5 Tahun)",
    subtitle: "Peta jalan terukur untuk mendongkrak indeks tata kelola kepegawaian daerah.",
    type: "table",
    tableHeaders: ["No", "Indikator Strategis", "Kondisi Saat Ini (Baseline)", "Target (3–5 Tahun)"],
    tableRows: [
      ["1", "Indeks Sistem Merit BKPSDM", "Kategori “Cukup”", "Kategori “Sangat Baik” (Skor > 325)"],
      ["2", "Indeks Profesionalitas ASN (IP-ASN)", "Kategori “Sedang”", "Kategori “Tinggi / Sangat Tinggi” (> 85)"],
      ["3", "Persentase ASN Memenuhi Standar Kompetensi", "55%", "90%"],
      ["4", "Pemetaan Talenta Berbasis 9-Box Matrix", "20% pegawai", "100% pegawai (Pimpinan & Pelaksana)"],
      ["5", "Digitalisasi Layanan Kepegawaian (Paperless)", "Sebagian (40%)", "Integrasi Penuh / Otomatisasi (100%)"]
    ],
    speakerNotes: "Berikut adalah target strategis 3-5 tahun ke depan: menaikkan Indeks Sistem Merit dari Cukup ke Sangat Baik (>325), IP-ASN ke Sangat Tinggi (>85), kompetensi ASN mencapai 90%, 100% talenta terpetakan dalam 9-box matrix, dan digitalisasi 100% terintegrasi SIASN."
  },
  {
    id: 6,
    category: "BAB II · AGENDA KERJA",
    title: "Agenda Kerja Berjenjang Berbasis Skala Prioritas",
    subtitle: "Tahapan implementasi strategis dari Quick Wins hingga pencapaian ASN World Class.",
    type: "cards",
    cards: [
      {
        title: "100 Hari Pertama (Quick Wins)",
        desc: "Audit Internal Manajemen Kepegawaian, penataan data dasar NIK & dokumen, penyederhanaan layanan kenaikan pangkat/pensiun ke SIASN BKN, serta pembentukan Tim Akselerasi Sistem Merit & Perbup Manajemen Talenta."
      },
      {
        title: "Tahun Ke-1 s.d. Ke-3 (Jangka Menengah)",
        desc: "Penerapan 9-Box Talent Matrix di seluruh instansi, pelaksanaan Program Redistribusi ASN Berkeadilan menuju distrik 3T dengan insentif khusus, serta peluncuran Jayapura Corporate University (J-CorpU)."
      },
      {
        title: "Tahun Ke-4 s.d. Ke-5 (Jangka Panjang)",
        desc: "Pencapaian kelembagaan Assessment Center terakreditasi A mandiri, mewujudkan budaya kerja Zero-Tolerance terhadap pelanggaran disiplin/korupsi, serta suksesi jabatan otomatis (ASN World Class)."
      }
    ],
    speakerNotes: "Agenda kerja disusun sistematis: 100 hari pertama fokus pada quick wins audit & digitalisasi SIASN; jangka menengah (Tahun 1-3) fokus pada talent matrix, redistribusi distrik 3T, dan J-CorpU; serta jangka panjang (Tahun 4-5) mewujudkan Assessment Center mandiri dan birokrasi World Class."
  },
  {
    id: 7,
    category: "BAB II · KEBIJAKAN UMUM",
    title: "Kerangka Regulasi & Kebijakan Afirmatif",
    subtitle: "Landasan hukum operasional dan afirmasi kepegawaian di Kabupaten Jayapura.",
    type: "cards",
    cards: [
      {
        title: "1. Peraturan Internal (Perbup)",
        desc: "• Perbup Manajemen Talenta & Perencanaan Suksesi\n• Perbup TPP Berbasis Sistem Merit & Beban Kerja Wilayah\n• Perbup Kerangka Pengembangan Kompetensi (Jayapura CorpU)"
      },
      {
        title: "2. Re-engineering SOP Pelayanan",
        desc: "• Transformasi tatap muka (walk-in) menjadi Digital Self-Service\n• SOP Penanganan Disiplin & Kode Etik yang transparan dan berkepastian hukum"
      },
      {
        title: "3. Kebijakan Afirmasi & Insentif",
        desc: "• Afirmasi OAP: Kuota khusus pengembangan kompetensi manajerial & fungsional\n• Insentif Wilayah 3T: TPP khusus perumahan & percepatan kenaikan pangkat"
      }
    ],
    speakerNotes: "Untuk melegitimasi kebijakan, kami mendorong Perbup Manajemen Talenta, Perbup TPP berbasis merit, dan Perbup J-CorpU. Diiringi re-engineering SOP menjadi digital self-service serta kebijakan afirmasi khusus OAP dan insentif nyata bagi ASN di wilayah 3T."
  },
  {
    id: 8,
    category: "BAB II · STRATEGI PENDEKATAN",
    title: "Pendekatan Sistem, KISS & Sosio-Kultural",
    subtitle: "Memadukan kerangka sistem holistik, pemecahan ego-sektoral, dan kearifan lokal Kenambai Umbai.",
    type: "cards",
    cards: [
      {
        title: "1. Pendekatan Sistem & KISS",
        desc: "• INPUT (Anjab, ABK, CAT)\n• PROSES (9-Box, J-CorpU, E-Kinerja)\n• OUTPUT & OUTCOME (Merit Sangat Baik)\n• KISS: Koordinasi (BKN/KASN), Integrasi (SIMPEG-SIASN), Simplifikasi (TTE), Sinkronisasi (RPJMD)"
      },
      {
        title: "2. Kearifan Lokal Kenambai Umbai",
        desc: "• Penghormatan Struktur Adat (Ondoafi / Ondo) dalam sosialisasi kebijakan\n• Pendekatan Humanis & Keberagaman\n• Musyawarah & Dialog Bermartabat di Obhe / Pendopo Adat untuk mufakat redistribusi pegawai"
      }
    ],
    speakerNotes: "Pendekatan kami menggunakan siklus Sistem (Input-Proses-Output-Outcome), metode KISS (Koordinasi, Integrasi, Simplifikasi, Sinkronisasi), serta Pendekatan Sosial Budaya Kenambai Umbai yang melibatkan para Ondoafi dan musyawarah di Obhe (pendopo adat)."
  },
  {
    id: 9,
    category: "BAB II · PROGRAM UNGGULAN",
    title: "5 Terobosan Inovatif Kepemimpinan Kepala BKPSDM",
    subtitle: "Inisiatif strategis untuk mengakselerasi transformasi SDM aparatur di Kabupaten Jayapura.",
    type: "grid",
    cards: [
      { title: "01. SIP-MERIT JAYAPURA", desc: "Dashboard analitis real-time mencakup kualifikasi, diklat, kinerja, dan disiplin dalam visual 9-Box Matrix untuk pengisian jabatan bebas bias." },
      { title: "02. PETA TALENTA OAP", desc: "Program mentoring, coaching, dan sertifikasi kompetensi khusus pegawai OAP untuk menyiapkan pipeline pemimpin strategis masa depan." },
      { title: "03. J-CORPU (Jayapura CorpU)", desc: "Pembelajaran terpadu 70% experiential learning, 20% social learning, dan 10% formal learning yang dapat diakses digital dari seluruh distrik." },
      { title: "04. GARDA BERBEDA", desc: "Gerakan Aparatur Berkinerja di Daerah Terpencil (3T) dengan TPP khusus, poin kredit ekstra (jalur cepat promosi), dan penyediaan fasilitas layak." },
      { title: "05. E-SMART BKPSDM", desc: "Aplikasi mobile integratif untuk layanan mandiri ASN (kenaikan pangkat, pensiun, cuti) secara real-time, paperless, dan zero-cost (anti-pungli)." }
    ],
    speakerNotes: "Lima program unggulan kami adalah: 1. SIP-Merit Jayapura, 2. Peta Talenta OAP, 3. Jayapura Corporate University (J-CorpU), 4. Garda Berbeda untuk distrik 3T, dan 5. E-Smart BKPSDM sebagai aplikasi mobile layanan mandiri ASN zero-cost."
  },
  {
    id: 10,
    category: "BAB III · PENUTUP",
    title: "Kesimpulan & Komitmen Pengabdian",
    subtitle: "Mewujudkan birokrasi Kabupaten Jayapura yang Profesional, Berintegritas, dan Berkinerja Tinggi.",
    type: "conclusion",
    cards: [
      {
        title: "Simpul Utama Transformasi",
        desc: "1. Penguatan Sistem Merit sebagai fondasi utama penempatan berbasis kompetensi.\n2. Integrasi Teknologi Digital (SIP-Merit & E-Smart) untuk transparansi & kecepatan layanan.\n3. Pemerataan Pembangunan melalui Kebijakan Afirmatif OAP & Kearifan Lokal Kenambai Umbai."
      },
      {
        title: "Komitmen Kepemimpinan",
        desc: "Sebagai calon Kepala BKPSDM Kabupaten Jayapura, saya siap mengabdikan seluruh potensi, integritas, dan kompetensi untuk mengawal agenda transformasi ini demi terwujudnya Kabupaten Jayapura yang Berkualitas, Sejahtera, dan Berbudaya."
      }
    ],
    speakerNotes: "Sebagai penutup, transformasi ASN ini adalah keharusan strategis. Dengan dukungan Pejabat Pembina Kepegawaian dan seluruh Perangkat Daerah, saya siap membawa BKPSDM Kabupaten Jayapura menjadi penggerak utama birokrasi berkinerja tinggi. Terima kasih."
  }
];
