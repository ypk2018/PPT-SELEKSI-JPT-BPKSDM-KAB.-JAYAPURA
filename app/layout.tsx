import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'Seleksi JPTP Kepala BKPSDM Kab. Jayapura 2026 - Maikel Paul Wally',
  description: 'Presentasi Eksekutif Lelang Jabatan Pimpinan Tinggi Pratama Kepala BKPSDM Kabupaten Jayapura Tahun 2026.',
  openGraph: {
    title: 'Seleksi JPTP Kepala BKPSDM Kab. Jayapura 2026',
    description: 'Transformasi Manajemen ASN Berbasis Sistem Merit dan Pengembangan Kompetensi.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seleksi JPTP Kepala BKPSDM Kab. Jayapura 2026',
    description: 'Transformasi Manajemen ASN Berbasis Sistem Merit dan Pengembangan Kompetensi.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
