import React from 'react';
import Image from 'next/image';

export function PemdaLogo({ className = "w-12 h-12", showText = false }: { className?: string; showText?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`relative flex items-center justify-center shrink-0 drop-shadow-md ${className}`}>
        <Image
          src="/assets/aistudio/Lambang_Kabupaten_Jayapura-removebg-preview_ff158541.png"
          alt="Lambang Kabupaten Jayapura - Kenambai Umbai"
          fill
          className="object-contain"
          referrerPolicy="no-referrer"
        />
      </div>

      {showText && (
        <div className="flex flex-col">
          <span className="text-xs font-bold tracking-wider text-slate-900 dark:text-white uppercase">
            Pemerintah Kabupaten Jayapura
          </span>
          <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold tracking-widest uppercase">
            Kenambai Umbai
          </span>
        </div>
      )}
    </div>
  );
}

export function PemdaWatermark() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] dark:opacity-[0.06] z-0 overflow-hidden">
      <div className="relative w-[450px] h-[450px]">
        <Image
          src="/assets/aistudio/Lambang_Kabupaten_Jayapura-removebg-preview_ff158541.png"
          alt="Watermark Kabupaten Jayapura"
          fill
          className="object-contain grayscale"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}

export function BerAkhlakLogo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 bg-amber-500/15 border border-amber-500/40 rounded-lg shadow-sm ${className}`}>
      <span className="text-xs font-extrabold tracking-wider text-amber-700 dark:text-amber-400 uppercase">
        Ber<span className="text-blue-700 dark:text-blue-400">AKHLAK</span>
      </span>
      <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300 hidden sm:inline">
        · Berorientasi Pelayanan · Akuntabel · Kompeten · Harmonis · Loyal · Adaptif · Kolaboratif
      </span>
    </div>
  );
}
