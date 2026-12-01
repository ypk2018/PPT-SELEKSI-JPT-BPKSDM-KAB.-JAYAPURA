'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, ChevronRight, Play, Square, RotateCcw, 
  Maximize, Minimize, Printer, Grid, FileText, Sparkles, 
  User, Award, Building2, CheckCircle2, Clock, Volume2, 
  BookOpen, ShieldCheck, Download, ExternalLink, HelpCircle
} from 'lucide-react';
import { slides, SlideData } from './slides';
import { PemdaLogo, PemdaWatermark, BerAkhlakLogo } from './PemdaLogo';

export function PresentationDeck() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentSlide = slides[currentSlideIndex];

  // Timer effect
  useEffect(() => {
    let interval: any;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const nextSlide = useCallback(() => {
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex(prev => prev + 1);
    }
  }, [currentSlideIndex]);

  const prevSlide = useCallback(() => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(prev => prev - 1);
    }
  }, [currentSlideIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        if (currentSlideIndex < slides.length - 1) {
          setCurrentSlideIndex(prev => prev + 1);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        if (currentSlideIndex > 0) {
          setCurrentSlideIndex(prev => prev - 1);
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentSlideIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentSlideIndex(slides.length - 1);
      } else if (e.key === 'n' || e.key === 'N') {
        setIsNotesOpen(prev => !prev);
      } else if (e.key === 'g' || e.key === 'G') {
        setIsGridOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(err => {
        console.error("Error attempting to enable fullscreen:", err);
      });
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remSecs.toString().padStart(2, '0')}`;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      ref={containerRef}
      className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}
    >
      {/* Top Navigation / Presentation Control Bar */}
      <header className="no-print flex items-center justify-between px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-3">
          <PemdaLogo className="w-11 h-11 shadow-md" showText={true} />
        </div>

        {/* Center: BerAKHLAK badge & Timer */}
        <div className="hidden lg:flex items-center gap-4">
          <BerAkhlakLogo />
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-xs font-mono">
            <Clock className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            <span>{formatTime(timerSeconds)}</span>
            <button 
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="ml-1 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
              title={isTimerRunning ? "Pause Timer" : "Start Timer"}
            >
              {isTimerRunning ? <Square className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
            </button>
            <button 
              onClick={() => { setTimerSeconds(0); setIsTimerRunning(false); }}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsGridOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Slide Grid Overview (G)"
          >
            <Grid className="w-4 h-4" />
            <span className="hidden sm:inline">Slides</span>
          </button>

          <button
            onClick={() => setIsNotesOpen(!isNotesOpen)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${isNotesOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700'}`}
            title="Speaker Notes (N)"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">Catatan</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-lg transition-colors"
            title="Print / Export PDF"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden sm:inline">Cetak</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* Main Slide Workspace */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
        <div className="w-full max-w-6xl aspect-[16/9] bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between overflow-hidden relative slide-container">
          
          {/* Subtle Official Logo Watermark Background */}
          <PemdaWatermark />

          {/* Slide Header Ribbon */}
          <div className="px-8 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-900/80 relative z-10">
            <div className="flex items-center gap-3">
              <PemdaLogo className="w-7 h-7" />
              <span className="text-xs font-bold tracking-widest text-blue-800 dark:text-blue-400 uppercase">
                {currentSlide.category}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-semibold px-3 py-1 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 rounded-full border border-blue-200 dark:border-blue-800">
                Slide {currentSlideIndex + 1} / {slides.length}
              </span>
            </div>
          </div>

          {/* Slide Body Content with Framer Motion Animation */}
          <div className="flex-1 px-8 py-6 overflow-y-auto flex flex-col justify-center relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlideIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="w-full"
              >
                {/* Cover Slide Layout */}
                {currentSlide.type === 'cover' && (
                  <div className="text-center max-w-4xl mx-auto space-y-6">
                    <div className="flex justify-center mb-2">
                      <PemdaLogo className="w-28 h-28 shadow-xl ring-4 ring-amber-400/30" />
                    </div>
                    <div className="space-y-3">
                      <span className="inline-block px-4 py-1 text-xs font-bold tracking-widest bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 rounded-full uppercase">
                        {currentSlide.category}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-serif font-bold text-slate-900 dark:text-white leading-tight">
                        {currentSlide.title}
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>
                    
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-2xl mx-auto bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                      <div>
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Disusun Oleh:</div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">MAIKEL PAUL WALLY, S.Pd., M.Pd</div>
                        <div className="text-xs text-slate-500 font-mono">NIP: 19781223 200312 1 006</div>
                      </div>
                      <div>
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Jabatan Saat Ini:</div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">Kepala Sekolah</div>
                        <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">Kandidat JPTP Kepala BKPSDM Kab. Jayapura</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Cards Layout */}
                {currentSlide.type === 'cards' && (
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 dark:text-white flex items-center gap-3">
                        <PemdaLogo className="w-8 h-8" />
                        <span>{currentSlide.title}</span>
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-sm text-slate-600 dark:text-slate-400 pl-11">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {currentSlide.cards?.map((card, idx) => (
                        <div key={idx} className="bg-slate-50/90 dark:bg-slate-800/70 p-5 rounded-xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between hover:shadow-md transition-shadow">
                          <div>
                            <div className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 mb-2 flex items-center justify-between">
                              <span>0{idx + 1}. FOKUS UTAMA</span>
                              <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                            </div>
                            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                              {card.title}
                            </h3>
                            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                              {card.desc}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Grid Layout (e.g. 6 issues or 5 programs) */}
                {currentSlide.type === 'grid' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 dark:text-white flex items-center gap-3">
                        <PemdaLogo className="w-8 h-8" />
                        <span>{currentSlide.title}</span>
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-sm text-slate-600 dark:text-slate-400 pl-11">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {currentSlide.cards?.map((card, idx) => (
                        <div key={idx} className="bg-slate-50/90 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-700/80">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                            {card.title}
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Table Layout */}
                {currentSlide.type === 'table' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 dark:text-white flex items-center gap-3">
                        <PemdaLogo className="w-8 h-8" />
                        <span>{currentSlide.title}</span>
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-sm text-slate-600 dark:text-slate-400 pl-11">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded-xl shadow-sm">
                      <table className="w-full text-left border-collapse text-xs md:text-sm">
                        <thead>
                          <tr className="bg-blue-900 text-white">
                            {currentSlide.tableHeaders?.map((th, idx) => (
                              <th key={idx} className="px-4 py-3 font-semibold">
                                {th}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {currentSlide.tableRows?.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white/90 dark:bg-slate-900/90' : 'bg-slate-50/90 dark:bg-slate-800/50'}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={`px-4 py-3 ${cIdx === 0 ? 'font-mono font-bold text-center w-12' : cIdx === 2 ? 'text-amber-600 dark:text-amber-400 font-medium' : cIdx === 3 ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'text-slate-700 dark:text-slate-300'}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Conclusion / Summary Layout */}
                {currentSlide.type === 'conclusion' && (
                  <div className="space-y-6 max-w-4xl mx-auto">
                    <div className="space-y-1 text-center">
                      <div className="flex justify-center mb-2">
                        <PemdaLogo className="w-14 h-14" />
                      </div>
                      <h2 className="text-xl md:text-2xl font-serif font-bold text-slate-900 dark:text-white">
                        {currentSlide.title}
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {currentSlide.cards?.map((card, idx) => (
                        <div key={idx} className="bg-slate-50/90 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700">
                          <h3 className="text-sm font-bold text-blue-800 dark:text-blue-400 mb-2 uppercase tracking-wide">
                            {card.title}
                          </h3>
                          <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Footer / Navigation Controls */}
          <div className="px-8 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/90 dark:bg-slate-900/90 relative z-10">
            <div className="flex items-center gap-3">
              <BerAkhlakLogo className="scale-90 origin-left hidden sm:flex" />
              <span className="text-xs text-slate-500 hidden md:inline">
                Pemerintah Kabupaten Jayapura · Seleksi JPTP Kepala BKPSDM 2026
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                disabled={currentSlideIndex === 0}
                className="flex items-center gap-1 px-4 py-2 text-xs font-semibold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-400">
                {currentSlideIndex + 1} / {slides.length}
              </span>

              <button
                onClick={nextSlide}
                disabled={currentSlideIndex === slides.length - 1}
                className="flex items-center gap-1 px-4 py-2 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Speaker Notes Drawer */}
        <AnimatePresence>
          {isNotesOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="no-print w-full max-w-6xl mt-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 p-4 rounded-xl shadow-lg flex items-start gap-3"
            >
              <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="text-xs font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wide mb-1">
                  Catatan Presenter (Maikel Paul Wally) — Slide {currentSlideIndex + 1}
                </div>
                <p className="text-xs md:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-serif">
                  {currentSlide.speakerNotes}
                </p>
              </div>
              <button 
                onClick={() => setIsNotesOpen(false)}
                className="text-xs text-amber-700 dark:text-amber-400 hover:underline font-semibold"
              >
                Tutup
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Slide Grid Overview Modal Drawer */}
      {isGridOpen && (
        <div className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[85vh] rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Grid className="w-5 h-5 text-blue-600" />
                Daftar Slide Presentasi ({slides.length} Slide)
              </h3>
              <button
                onClick={() => setIsGridOpen(false)}
                className="text-xs font-semibold px-3 py-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
              >
                Tutup (Esc)
              </button>
            </div>

            <div className="flex-1 p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 overflow-y-auto">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setCurrentSlideIndex(idx);
                    setIsGridOpen(false);
                  }}
                  className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between ${currentSlideIndex === idx ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 ring-2 ring-blue-500/20' : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'}`}
                >
                  <div>
                    <div className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400 mb-1">
                      SLIDE {s.id} · {s.category}
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-2 mb-1">
                      {s.title}
                    </h4>
                  </div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate mt-2">
                    {s.subtitle || s.category}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
