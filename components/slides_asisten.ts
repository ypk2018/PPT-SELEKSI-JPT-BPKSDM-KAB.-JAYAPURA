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

export const slidesAsisten: SlideData[] = [
  {
    id: 1,
    category: "SELEKSI JPTP ASISTEN PEMERINTAHAN",
    title: "PENGUATAN KOORDINASI DAN SINERGI PENYELENGGARAAN PEMERINTAHAN DAERAH",
    subtitle: "Dalam Mewujudkan Tata Kelola Pemerintahan yang Efektif, Responsif, dan Berorientasi pada Pelayanan Masyarakat di Kabupaten Jayapura",
    type: "cover",
    speakerNotes: "Selamat pagi/siang kepada Tim Penguji Pansel JPTP Kabupaten Jayapura. Saya Maikel Paul Wally, S.Pd., M.Pd., memaparkan gagasan strategis sebagai calon Asisten Bidang Pemerintahan Setda Kabupaten Jayapura Tahun 2026. Makalah ini berfokus pada penguatan koordinasi lintas sektoral dan sinergi penyelenggaraan pemerintahan daerah.",
    content: [
      "Pemerintah Kabupaten Jayapura · Provinsi Papua · Tahun 2026",
      "Disusun oleh: MAIKEL PAUL WALLY, S.Pd., M.Pd (NIP: 19781223 200312 1 006)"
    ]
  },
  {
    id: 2,
    category: "PENDAHULUAN",
    title: "Urgensi dan Kedudukan Strategis Jabatan Asisten Pemerintahan",
    subtitle: "Motor penggerak utama dalam arsitektur birokrasi pemerintahan daerah, hukum, ketenteraman, dan kesejahteraan rakyat.",
    type: "cards",
    cards: [
      {
        title: "1. Unsur Staf Pembantu Pimpinan",
        desc: "Bertanggung jawab kepada Sekretaris Daerah, mengoordinasikan penyusunan kebijakan, pelaksanaan tugas perangkat daerah, pemantauan dan evaluasi bidang pemerintahan dan hukum."
      },
      {
        title: "2. Geografi & Demografi Unik",
        desc: "Menghadapi tantangan wilayah pesisir Danau Sentani, perkotaan Sentani, hingga pedalaman dan pegunungan yang memerlukan kehadiran negara secara nyata."
      },
      {
        title: "3. Otonomi Khusus Papua",
        desc: "Menerjemahkan kebijakan desentralisasi asimetris ke dalam tata kelola pemerintahan yang responsif, berpihak pada perlindungan hak-hak masyarakat adat."
      }
    ],
    speakerNotes: "Jabatan Asisten Bidang Pemerintahan Setda memiliki kedudukan krusial sebagai simpul koordinasi lintas sektoral dalam menghadapi keunikan geografis dan otonomi khusus Papua."
  },
  {
    id: 3,
    category: "ANALISIS FAKTUAL",
    title: "Permasalahan Penyelenggaraan Tupoksi Asisten Pemerintahan",
    subtitle: "Identifikasi komprehensif 5 tantangan nyata dan mendasar dalam tata kelola birokrasi daerah.",
    type: "grid",
    cards: [
      { title: "01. Sistem Merit & Talent Pool", desc: "Belum optimalnya integrasi sistem merit; penempatan pegawai belum sepenuhnya berbasis kualifikasi dan kompetensi serta belum ada data pemetaan talenta akurat." },
      { title: "02. Distribusi Pegawai Antarwilayah", desc: "Disparitas mencolok beban kerja dan rasio pegawai antara wilayah perkotaan (Sentani) dengan wilayah distrik terpencil dan pegunungan." },
      { title: "03. Pengembangan Kompetensi", desc: "Program pengembangan kompetensi masih bersifat parsial dan belum berbasis analisis kebutuhan riil organisasi (Training Need Analysis)." },
      { title: "04. Manajemen Kinerja & Akuntabilitas", desc: "Budaya kerja masih berorientasi pada proses administratif (kepatuhan prosedural) semata daripada pencapaian hasil akhir yang riil." },
      { title: "05. Digitalisasi Layanan Pemerintahan", desc: "Transformasi digital lambat, integrasi sistem antar-OPD belum optimal mengakibatkan fragmentasi data dan lambatnya pengambilan keputusan." }
    ],
    speakerNotes: "Analisis faktual mengidentifikasi 5 permasalahan: sistem merit belum optimal, disparitas distribusi pegawai, kompetensi parsial, manajemen kinerja administratif, dan digitalisasi yang masih lambat."
  },
  {
    id: 4,
    category: "PEMIKIRAN STRATEGIS",
    title: "Visi Daerah & Reformasi Birokrasi Internal",
    subtitle: "Visi: 'Terwujudnya Kabupaten Jayapura yang Mandiri, Maju, Sejahtera, dan Berkebudayaan'",
    type: "cards",
    cards: [
      {
        title: "A. 4 Misi Utama Daerah",
        desc: "1. Tata kelola pemerintahan bersih & akuntabel\n2. Akselerasi SDM cerdas & berdaya saing\n3. Perekonomian kerakyatan potensi lokal\n4. Memperkuat keharmonisan sosial & adat istiadat"
      },
      {
        title: "B. Reformasi Birokrasi Internal",
        desc: "Memastikan mesin birokrasi di bawah koordinasi bidang pemerintahan bekerja secara sinkron dan menghilangkan ego sektoral (silo mentality) antar-OPD."
      },
      {
        title: "C. Pelayanan Responsif",
        desc: "Menjadikan birokrasi sebagai pelayan masyarakat yang tanggap terhadap dinamika kebutuhan warga di seluruh distrik."
      }
    ],
    speakerNotes: "Visi Mandiri, Maju, Sejahtera, dan Berkebudayaan dijabarkan melalui reformasi birokrasi internal yang menghilangkan ego sektoral dan memperkuat koordinasi lintas OPD."
  },
  {
    id: 5,
    category: "TUJUAN STRATEGIS",
    title: "Sasaran Utama Asisten Bidang Pemerintahan",
    subtitle: "Penjabaran langsung tupoksi dalam mewujudkan tata kelola pemerintahan yang efektif.",
    type: "cards",
    cards: [
      {
        title: "1. Efektivitas Koordinasi Lintas Sektor",
        desc: "Tercapainya kebijakan keselarasan dan pelaksanaan program antara perangkat daerah, instansi vertikal, lembaga adat, dan pemangku kepentingan lainnya."
      },
      {
        title: "2. Tata Kelola Kepegawaian Profesional",
        desc: "Terbangunnya sistem meritokrasi, pemerataan distribusi pegawai, dan peningkatan indeks profesionalitas ASN di lingkungan Pemkab Jayapura."
      },
      {
        title: "3. Ketenteraman & Pelayanan Publik",
        desc: "Terselenggaranya deteksi dini konflik sosial, penegakan produk hukum daerah yang berkeadilan, serta peningkatan indeks kepuasan masyarakat di distrik dan kampung."
      }
    ],
    speakerNotes: "Tujuan strategis mencakup efektivitas koordinasi lintas sektor, tata kelola kepegawaian profesional, serta peningkatan ketenteraman dan pelayanan publik."
  },
  {
    id: 6,
    category: "AGENDA KERJA",
    title: "Agenda Kerja Prioritas Asisten Pemerintahan",
    subtitle: "Langkah operasional untuk memperkuat koordinasi dan sinergi pemerintahan daerah.",
    type: "cards",
    cards: [
      {
        title: "1. Konsolidasi Tata Kelola & Kepegawaian",
        desc: "Melakukan audit kepegawaian menyeluruh, mengatur ulang distribusi pegawai, dan mendorong penerapan sistem merit berbasis digital."
      },
      {
        title: "2. Koordinasi Pemerintahan Umum & Otsus",
        desc: "Mengoptimalkan Forkopimda serta membangun sinergi permanen dengan DPRD dan para Pemangku Adat (Khenambai Umbai)."
      },
      {
        title: "3. Akselerasi Transformasi Digital",
        desc: "Mendorong integrasi administrasi kependudukan, perizinan, dan pengaduan masyarakat berbasis elektronik (e-Government)."
      },
      {
        title: "4. Peningkatan Kapasitas & Disiplin",
        desc: "Menyelenggarakan diklat kepemimpinan berbasis kompetensi dan memperketat pengawasan melekat terhadap disiplin ASN."
      }
    ],
    speakerNotes: "Agenda kerja meliputi konsolidasi tata kelola, penguatan Forkopimda & Pemangku Adat, akselerasi e-Government, serta peningkatan disiplin ASN."
  },
  {
    id: 7,
    category: "KEBIJAKAN UMUM",
    title: "Kerangka Regulasi, SOP & Afirmasi Kebijakan",
    subtitle: "Landasan legal dan operasional untuk mengeksekusi agenda kerja secara berkelanjutan.",
    type: "cards",
    cards: [
      {
        title: "1. Regulasi Internal (Perbup)",
        desc: "Penyusunan Perbup tentang Pedoman Penilaian Kinerja ASN berbasis Key Performance Indicators (KPI) yang terhubung langsung dengan TPP."
      },
      {
        title: "2. Standar Operasional Prosedur (SOP)",
        desc: "Penerbitan SOP Terpadu untuk penyelesaian penanganan masalah sosial, ketenteraman, dan urusan umum lintas OPD dan instansi vertikal."
      },
      {
        title: "3. Afirmasi & Insentif Daerah",
        desc: "Pemberian izin khusus dan insentif daerah terpencil bagi ASN yang bertugas di distrik pedalaman dan pegunungan untuk mempertahankan talenta birokrasi."
      }
    ],
    speakerNotes: "Kebijakan umum meliputi Perbup KPI/TPP, SOP Terpadu lintas OPD, serta insentif khusus bagi ASN di wilayah terpencil."
  },
  {
    id: 8,
    category: "STRATEGI PENDEKATAN",
    title: "Pendekatan Sistem, KISS & Sosial Budaya",
    subtitle: "Memadukan kerangka Input-Proses-Hasil, prinsip koordinasi, dan kearifan lokal Kenambai Umbai.",
    type: "cards",
    cards: [
      {
        title: "1. Pendekatan Sistem & KISS",
        desc: "• Masukan (Input) & Proses (Process) yang transparan\n• Hasil (Output & Outcome): Dirasakan langsung masyarakat & meningkatkan kesejahteraan\n• KISS: Koordinasi, Integrasi, Simplifikasi, Sinkronisasi"
      },
      {
        title: "2. Kearifan Lokal Kenambai Umbai",
        desc: "• Penghormatan Struktur Adat: Melibatkan Ondoafi, Kepala Suku, dan tokoh masyarakat\n• Pendekatan Humanis & Keberagaman: Membangun institusi inklusif dan dialog kultural"
      }
    ],
    speakerNotes: "Strategi pendekatan menggunakan siklus Input-Proses-Hasil, prinsip KISS, serta penghormatan struktur adat Kenambai Umbai."
  },
  {
    id: 9,
    category: "PROGRAM PRIORITAS",
    title: "3 Terobosan Inovatif Asisten Bidang Pemerintahan",
    subtitle: "Inisiatif orisinil untuk menjawab persoalan faktual di Kabupaten Jayapura.",
    type: "grid",
    cards: [
      { title: "01. SIMANTAP", desc: "Sistem Manajemen Talenta dan Pemerataan Pegawai: Aplikasi digital memetakan kompetensi ASN dan mengatur rotasi objektif ke distrik terpencil." },
      { title: "02. KLINIK PELAYANAN DISTRIK TERPADU (KPDT)", desc: "Program jemput bola di mana tim koordinasi kecamatan dan OPD teknis turun berkala ke kampung menyelesaikan administrasi kependudukan dan perizinan." },
      { title: "03. JARINGAN ASPIRASI & PENGADUAN CEPAT (JAPEC-KU)", desc: "Pembangunan Command Center terintegrasi menghubungkan pengaduan masyarakat secara real-time dengan SLA terpantau langsung oleh pimpinan." }
    ],
    speakerNotes: "Tiga program prioritas: SIMANTAP untuk talenta & pemerataan, KPDT jemput bola ke kampung, dan JAPEC-KU Command Center pengaduan cepat."
  },
  {
    id: 10,
    category: "PENUTUP",
    title: "Kesimpulan & Komitmen Pengabdian",
    subtitle: "Menuju tata kelola pemerintahan yang efektif, responsif, dan berorientasi pada pelayanan masyarakat.",
    type: "conclusion",
    cards: [
      {
        title: "Simpul Utama",
        desc: "Penguatan koordinasi lintas sektor, pemerataan pegawai, penerapan sistem merit, kerangka Input-Process-Output, prinsip KISS, dan terobosan SIMANTAP, KPDT, JAPEC-KU."
      },
      {
        title: "Komitmen Kepemimpinan",
        desc: "Komitmen penuh mendedikasikan seluruh potensi untuk menggerakkan birokrasi Pemkab Jayapura yang berintegritas dan profesional demi mewujudkan Kabupaten Jayapura yang Mandiri, Maju, Sejahtera, dan Berkebudayaan."
      }
    ],
    speakerNotes: "Kesimpulan dan komitmen penuh untuk mengabdi demi kemajuan Kabupaten Jayapura. Terima kasih."
  }
];
