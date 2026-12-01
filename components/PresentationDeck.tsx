'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, ChevronRight, Play, Square, RotateCcw, 
  Maximize, Minimize, Printer, Grid, FileText, Sparkles, 
  User, Award, Building2, CheckCircle2, Clock, Volume2, 
  BookOpen, ShieldCheck, Download, ExternalLink, HelpCircle,
  ZoomIn, ZoomOut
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
  const [zoomLevel, setZoomLevel] = useState<number>(100); // 80 to 130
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

  const handleZoomIn = () => {
    setZoomLevel(prev => Math.min(prev + 10, 130));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 10, 80));
  };

  return (
    <div 
      ref={containerRef}
      className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}
    >
      {/* Top Navigation / Presentation Control Bar */}
      <header className="no-print flex items-center justify-between px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur sticky top-0 z-40 shadow-sm">
        <div className="flex items-center gap-3">
          <PemdaLogo className="w-12 h-12 shadow-md" showText={true} />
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
          {/* Zoom Controls */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700">
            <button
              onClick={handleZoomOut}
              className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md transition-colors"
              title="Zoom Out (-)"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono font-medium">{zoomLevel}%</span>
            <button
              onClick={handleZoomIn}
              className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md transition-colors"
              title="Zoom In (+)"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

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
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-700 text-white hover:bg-blue-800 rounded-lg transition-colors shadow-sm"
            title="Print / Export PDF (2 Slides per page)"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak (2 Per Lembar)</span>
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

      {/* Main Slide Workspace (Screen View) */}
      <main className="no-print flex-1 flex flex-col items-center justify-center p-4 md:p-6 relative overflow-auto">
        <div 
          className="w-full max-w-7xl aspect-[16/9] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between overflow-hidden relative slide-container transition-transform duration-200"
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'center center' }}
        >
          
          {/* Subtle Official Logo Watermark Background */}
          <PemdaWatermark />

          {/* Slide Header Ribbon */}
          <div className="px-10 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/90 dark:bg-slate-900/90 relative z-10">
            <div className="flex items-center gap-3">
              <PemdaLogo className="w-8 h-8" />
              <span className="text-xs md:text-sm font-bold tracking-widest text-blue-800 dark:text-blue-400 uppercase">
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
          <div className="flex-1 px-10 py-6 overflow-y-auto flex flex-col justify-center relative z-10">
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
                  <div className="text-center max-w-5xl mx-auto space-y-6">
                    <div className="flex justify-center mb-2">
                      <PemdaLogo className="w-32 h-32 shadow-xl ring-4 ring-amber-400/30" />
                    </div>
                    <div className="space-y-3">
                      <span className="inline-block px-4 py-1 text-xs font-bold tracking-widest bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 rounded-full uppercase">
                        {currentSlide.category}
                      </span>
                      <h2 className="text-2xl md:text-4xl font-serif font-bold text-slate-900 dark:text-white leading-tight">
                        {currentSlide.title}
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-4xl mx-auto leading-relaxed">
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
                  <div className="space-y-6 max-w-5xl mx-auto">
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
          <div className="px-10 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/90 dark:bg-slate-900/90 relative z-10">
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
              className="no-print w-full max-w-7xl mt-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/50 p-4 rounded-xl shadow-lg flex items-start gap-3"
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

      {/* PRINT-ONLY CONTAINER: 2 slides per page, exactly 5 pages for 10 slides */}
      <div className="print-only-container hidden print:block">
        {Array.from({ length: Math.ceil(slides.length / 2) }).map((_, pageIdx) => (
          <div key={pageIdx} className="print-page flex flex-col justify-between h-screen w-full page-break-after">
            {[0, 1].map(offset => {
              const slideIdx = pageIdx * 2 + offset;
              const s = slides[slideIdx];
              if (!s) return null;
              return (
                <div key={s.id} className="print-slide-box border border-slate-300 p-6 rounded-xl bg-white flex flex-col justify-between h-[48%] mb-4">
                  <div className="flex items-center justify-between border-b pb-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-blue-800 uppercase">{s.category}</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-slate-600">Slide {s.id} / {slides.length}</span>
                  </div>

                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="text-lg font-serif font-bold text-slate-900 mb-2">{s.title}</h3>
                    {s.subtitle && <p className="text-xs text-slate-600 mb-3">{s.subtitle}</p>}

                    {s.cards && (
                      <div className="grid grid-cols-3 gap-3">
                        {s.cards.map((c, cIdx) => (
                          <div key={cIdx} className="bg-slate-50 p-3 rounded border text-[10px]">
                            <div className="font-bold text-blue-900 mb-1">{c.title}</div>
                            <div className="text-slate-700 leading-tight">{c.desc}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {s.tableRows && (
                      <table className="w-full text-[10px] border-collapse">
                        <thead>
                          <tr className="bg-blue-900 text-white">
                            {s.tableHeaders?.map((th, i) => <th key={i} className="p-1.5">{th}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {s.tableRows.map((r, rI) => (
                            <tr key={rI} className="border-b">
                              {r.map((cell, cI) => <td key={cI} className="p-1.5 text-slate-800">{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>

                  <div className="border-t pt-2 flex items-center justify-between text-[9px] text-slate-500">
                    <span>Seleksi JPTP Kepala BKPSDM Kab. Jayapura 2026 · Maikel Paul Wally, S.Pd., M.Pd</span>
                    <span>Pemerintah Kabupaten Jayapura</span>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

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
