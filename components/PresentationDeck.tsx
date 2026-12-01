'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, ChevronRight, Play, Square, RotateCcw, 
  Maximize, Minimize, Printer, Grid, FileText, Sparkles, 
  User, Award, Building2, CheckCircle2, Clock, Volume2, 
  BookOpen, ShieldCheck, Download, ExternalLink, HelpCircle,
  ZoomIn, ZoomOut, Monitor, Presentation
} from 'lucide-react';
import { slidesBkpsdm } from './slides_bkpsdm';
import { slidesAsisten } from './slides_asisten';
import { PemdaLogo, PemdaWatermark, BerAkhlakLogo } from './PemdaLogo';

export function PresentationDeck() {
  const [activeDeck, setActiveDeck] = useState<'bkpsdm' | 'asisten'>('bkpsdm');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isGridOpen, setIsGridOpen] = useState(false);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const containerRef = useRef<HTMLDivElement>(null);

  const slides = activeDeck === 'bkpsdm' ? slidesBkpsdm : slidesAsisten;
  const currentSlide = slides[currentSlideIndex] || slides[0];

  // Reset slide index when switching deck
  const handleDeckChange = (deck: 'bkpsdm' | 'asisten') => {
    setActiveDeck(deck);
    setCurrentSlideIndex(0);
  };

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
  }, [currentSlideIndex, slides.length]);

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
  }, [currentSlideIndex, slides.length]);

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
    setZoomLevel(prev => Math.min(prev + 10, 140));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.max(prev - 10, 75));
  };

  return (
    <div 
      ref={containerRef}
      className={`min-h-screen flex flex-col transition-colors duration-300 ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}
    >
      {/* Top Navigation / Presentation Control Bar */}
      <header className="no-print flex flex-wrap items-center justify-between px-6 py-3 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur sticky top-0 z-40 shadow-sm gap-4">
        <div className="flex items-center gap-3">
          <PemdaLogo className="w-12 h-12 shadow-md" showText={true} />
        </div>

        {/* Center Deck Switcher Tabs */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => handleDeckChange('bkpsdm')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeDeck === 'bkpsdm' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-700 dark:text-slate-300 hover:text-slate-950'}`}
          >
            <Presentation className="w-4 h-4" />
            <span>PPT 1: Kepala BKPSDM</span>
          </button>
          <button
            onClick={() => handleDeckChange('asisten')}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${activeDeck === 'asisten' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-700 dark:text-slate-300 hover:text-slate-950'}`}
          >
            <Presentation className="w-4 h-4" />
            <span>PPT 2: Asisten Pemerintahan</span>
          </button>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Zoom In / Out Controls */}
          <div className="hidden xl:flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-0.5 border border-slate-200 dark:border-slate-700 shadow-sm">
            <button
              onClick={handleZoomOut}
              className="flex items-center gap-1 px-2.5 py-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md transition-colors text-xs font-medium"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono font-bold text-blue-600 dark:text-blue-400">{zoomLevel}%</span>
            <button
              onClick={handleZoomIn}
              className="flex items-center gap-1 px-2.5 py-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-md transition-colors text-xs font-medium"
              title="Zoom In"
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
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-blue-700 text-white hover:bg-blue-800 rounded-lg transition-colors shadow-sm"
            title="Cetak 2 Slide per Lembar"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak (2 Per Lembar)</span>
          </button>

          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 rounded-lg transition-colors shadow-sm"
            title="Perbesar Seluruh Layar (Fullscreen)"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            <span className="hidden md:inline">Perbesar Layar</span>
          </button>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-xs font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* Main Slide Workspace (Screen View - Fullscreen Viewport Fill & Width Scaling) */}
      <main className="no-print flex-1 flex flex-col items-center justify-center p-2 md:p-4 relative overflow-hidden w-full h-full">
        <div 
          className="w-full h-full flex-1 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between overflow-hidden relative slide-container transition-transform duration-200"
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'center center' }}
        >
          
          {/* Subtle Official Logo Watermark Background */}
          <PemdaWatermark />

          {/* Slide Header Ribbon */}
          <div className="px-10 pt-5 pb-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900 relative z-10 shadow-xs">
            <div className="flex items-center gap-3">
              <PemdaLogo className="w-10 h-10" />
              <div>
                <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                  {activeDeck === 'bkpsdm' ? 'Seleksi JPTP Kepala BKPSDM' : 'Seleksi JPTP Asisten Pemerintahan'}
                </span>
                <div className="text-base md:text-xl font-extrabold tracking-wide text-blue-900 dark:text-blue-300 uppercase">
                  {currentSlide.category}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm md:text-base font-mono font-bold px-4 py-1.5 bg-blue-100 dark:bg-blue-950 text-blue-900 dark:text-blue-200 rounded-full border border-blue-300 dark:border-blue-700">
                Slide {currentSlideIndex + 1} / {slides.length}
              </span>
            </div>
          </div>

          {/* Slide Body Content - Expanded to fill entire width and height */}
          <div className="flex-1 px-12 py-8 md:px-16 md:py-10 overflow-y-auto flex flex-col justify-center relative z-10 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeDeck}-${currentSlideIndex}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="w-full h-full flex flex-col justify-center"
              >
                {/* Cover Slide Layout */}
                {currentSlide.type === 'cover' && (
                  <div className="text-center max-w-6xl mx-auto space-y-8 my-auto">
                    <div className="flex justify-center mb-4">
                      <PemdaLogo className="w-40 h-40 shadow-2xl ring-4 ring-amber-400/40" />
                    </div>
                    <div className="space-y-5">
                      <span className="inline-block px-6 py-2 text-sm font-extrabold tracking-widest bg-blue-100 dark:bg-blue-900/60 text-blue-900 dark:text-blue-200 rounded-full uppercase shadow-sm border border-blue-300">
                        {currentSlide.category}
                      </span>
                      <h2 className="text-2xl md:text-4xl lg:text-5xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                        {currentSlide.title}
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-base md:text-xl text-slate-800 dark:text-slate-200 max-w-5xl mx-auto leading-relaxed font-medium">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>
                    
                    <div className="pt-6 border-t border-slate-300 dark:border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl mx-auto bg-slate-100 dark:bg-slate-800/80 p-6 rounded-2xl border border-slate-300 dark:border-slate-700 shadow-md">
                      <div>
                        <div className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">Disusun Oleh:</div>
                        <div className="text-lg font-extrabold text-slate-900 dark:text-white">MAIKEL PAUL WALLY, S.Pd., M.Pd</div>
                        <div className="text-sm text-slate-700 dark:text-slate-300 font-mono mt-0.5 font-bold">NIP: 19781223 200312 1 006</div>
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">Jabatan Saat Ini:</div>
                        <div className="text-lg font-extrabold text-slate-900 dark:text-white">Kepala Sekolah</div>
                        <div className="text-sm text-blue-800 dark:text-blue-300 font-bold mt-0.5">
                          {activeDeck === 'bkpsdm' ? 'Kandidat JPTP Kepala BKPSDM Kab. Jayapura' : 'Kandidat JPTP Asisten Pemerintahan Kab. Jayapura'}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Cards Layout */}
                {currentSlide.type === 'cards' && (
                  <div className="space-y-8 w-full my-auto">
                    <div className="space-y-3">
                      <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-slate-900 dark:text-white flex items-center gap-4">
                        <PemdaLogo className="w-12 h-12" />
                        <span>{currentSlide.title}</span>
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-lg md:text-xl text-slate-800 dark:text-slate-200 pl-16 font-semibold">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
                      {currentSlide.cards?.map((card, idx) => (
                        <div key={idx} className="bg-slate-100 dark:bg-slate-800/90 p-8 rounded-2xl border-2 border-slate-300 dark:border-slate-700 flex flex-col justify-between shadow-lg">
                          <div>
                            <div className="text-xs md:text-sm font-mono font-extrabold text-blue-800 dark:text-blue-400 mb-4 flex items-center justify-between">
                              <span>0{idx + 1}. FOKUS UTAMA</span>
                              <div className="w-3.5 h-3.5 rounded-full bg-amber-500 shadow-xs"></div>
                            </div>
                            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white mb-4 leading-snug">
                              {card.title}
                            </h3>
                            <p className="text-base md:text-lg text-slate-800 dark:text-slate-200 whitespace-pre-line leading-relaxed font-medium">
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
                  <div className="space-y-6 w-full my-auto">
                    <div className="space-y-2">
                      <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-slate-900 dark:text-white flex items-center gap-4">
                        <PemdaLogo className="w-12 h-12" />
                        <span>{currentSlide.title}</span>
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-lg md:text-xl text-slate-800 dark:text-slate-200 pl-16 font-semibold">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                      {currentSlide.cards?.map((card, idx) => (
                        <div key={idx} className="bg-slate-100 dark:bg-slate-800/80 p-6 rounded-2xl border-2 border-slate-300 dark:border-slate-700 shadow-md">
                          <h3 className="text-lg md:text-xl font-extrabold text-slate-900 dark:text-white mb-3 flex items-center gap-3">
                            <span className="w-3.5 h-3.5 rounded-full bg-amber-500 shrink-0 shadow-xs"></span>
                            {card.title}
                          </h3>
                          <p className="text-sm md:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                            {card.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Table Layout */}
                {currentSlide.type === 'table' && (
                  <div className="space-y-6 w-full my-auto">
                    <div className="space-y-2">
                      <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-slate-900 dark:text-white flex items-center gap-4">
                        <PemdaLogo className="w-12 h-12" />
                        <span>{currentSlide.title}</span>
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-lg md:text-xl text-slate-800 dark:text-slate-200 pl-16 font-semibold">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="overflow-x-auto border-2 border-slate-300 dark:border-slate-700 rounded-2xl shadow-xl w-full bg-white dark:bg-slate-900">
                      <table className="w-full text-left border-collapse text-base md:text-lg">
                        <thead>
                          <tr className="bg-blue-900 text-white font-extrabold">
                            {currentSlide.tableHeaders?.map((th, idx) => (
                              <th key={idx} className="px-6 py-5 font-bold">
                                {th}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y-2 divide-slate-200 dark:divide-slate-800 font-medium">
                          {currentSlide.tableRows?.map((row, rIdx) => (
                            <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50 dark:bg-slate-800/70'}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={`px-6 py-5 ${cIdx === 0 ? 'font-mono font-extrabold text-center w-20 text-slate-900 dark:text-white' : cIdx === 2 ? 'text-amber-700 dark:text-amber-400 font-extrabold' : cIdx === 3 ? 'text-emerald-800 dark:text-emerald-400 font-black' : 'text-slate-900 dark:text-slate-100 font-bold'}`}>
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
                  <div className="space-y-8 max-w-6xl mx-auto w-full my-auto">
                    <div className="space-y-3 text-center">
                      <div className="flex justify-center mb-3">
                        <PemdaLogo className="w-20 h-20 shadow-xl" />
                      </div>
                      <h2 className="text-3xl md:text-4xl font-serif font-extrabold text-slate-900 dark:text-white">
                        {currentSlide.title}
                      </h2>
                      {currentSlide.subtitle && (
                        <p className="text-lg md:text-xl text-slate-800 dark:text-slate-200 font-semibold">
                          {currentSlide.subtitle}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                      {currentSlide.cards?.map((card, idx) => (
                        <div key={idx} className="bg-slate-100 dark:bg-slate-800/90 p-8 rounded-2xl border-2 border-slate-300 dark:border-slate-700 shadow-lg">
                          <h3 className="text-lg md:text-xl font-extrabold text-blue-900 dark:text-blue-400 mb-4 uppercase tracking-wide">
                            {card.title}
                          </h3>
                          <p className="text-base md:text-lg text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed font-semibold">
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
          <div className="px-10 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900 relative z-10 shadow-xs">
            <div className="flex items-center gap-3">
              <BerAkhlakLogo className="scale-100 origin-left hidden sm:flex shadow-xs" />
              <span className="text-xs md:text-sm text-slate-700 dark:text-slate-300 font-bold hidden md:inline">
                Pemerintah Kabupaten Jayapura · Seleksi JPTP 2026
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={prevSlide}
                disabled={currentSlideIndex === 0}
                className="flex items-center gap-1.5 px-6 py-3 text-sm md:text-base font-bold bg-white dark:bg-slate-800 border-2 border-slate-300 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm text-slate-900 dark:text-white"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>Sebelumnya</span>
              </button>

              <span className="text-sm md:text-base font-mono font-extrabold text-slate-900 dark:text-white px-3">
                {currentSlideIndex + 1} / {slides.length}
              </span>

              <button
                onClick={nextSlide}
                disabled={currentSlideIndex === slides.length - 1}
                className="flex items-center gap-1.5 px-6 py-3 text-sm md:text-base font-bold bg-blue-700 text-white hover:bg-blue-800 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
              >
                <span>Berikutnya</span>
                <ChevronRight className="w-5 h-5" />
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
              className="no-print w-full max-w-7xl mt-4 bg-amber-100 dark:bg-amber-950/60 border-2 border-amber-300 dark:border-amber-800 p-4 rounded-xl shadow-lg flex items-start gap-3"
            >
              <BookOpen className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="text-xs font-extrabold text-amber-900 dark:text-amber-200 uppercase tracking-wide mb-1">
                  Catatan Presenter (Maikel Paul Wally) — Slide {currentSlideIndex + 1}
                </div>
                <p className="text-xs md:text-sm text-slate-900 dark:text-slate-100 leading-relaxed font-bold">
                  {currentSlide.speakerNotes}
                </p>
              </div>
              <button 
                onClick={() => setIsNotesOpen(false)}
                className="text-xs text-amber-900 dark:text-amber-300 hover:underline font-extrabold"
              >
                Tutup
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* PRINT-ONLY CONTAINER: Exact high-fidelity visual rendering of all slides, 2 slides per page */}
      <div className="print-only-container hidden print:block">
        {Array.from({ length: Math.ceil(slides.length / 2) }).map((_, pageIdx) => (
          <div key={pageIdx} className="print-page flex flex-col justify-between h-screen w-full page-break-after bg-white">
            {[0, 1].map(offset => {
              const slideIdx = pageIdx * 2 + offset;
              const s = slides[slideIdx];
              if (!s) return null;
              return (
                <div key={s.id} className="print-slide-box border-2 border-slate-300 p-6 rounded-2xl bg-white flex flex-col justify-between h-[48%] mb-4 shadow-sm">
                  {/* Print Slide Header */}
                  <div className="flex items-center justify-between border-b-2 border-slate-200 pb-2 mb-3">
                    <div className="flex items-center gap-2">
                      <PemdaLogo className="w-8 h-8" />
                      <div>
                        <span className="text-[10px] font-bold text-amber-700 uppercase">Seleksi JPTP 2026</span>
                        <div className="text-xs font-extrabold text-blue-900 uppercase">{s.category}</div>
                      </div>
                    </div>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 bg-blue-100 text-blue-900 rounded">Slide {s.id} / {slides.length}</span>
                  </div>

                  {/* Print Slide Body */}
                  <div className="flex-1 flex flex-col justify-center">
                    {s.type === 'cover' ? (
                      <div className="text-center space-y-2">
                        <h3 className="text-lg font-serif font-extrabold text-slate-900">{s.title}</h3>
                        <p className="text-xs text-slate-700 font-medium">{s.subtitle}</p>
                        <div className="text-xs font-bold text-slate-900 mt-2">MAIKEL PAUL WALLY, S.Pd., M.Pd (NIP: 19781223 200312 1 006)</div>
                      </div>
                    ) : (
                      <>
                        <h3 className="text-base font-serif font-extrabold text-slate-900 mb-1">{s.title}</h3>
                        {s.subtitle && <p className="text-xs text-slate-700 mb-2 font-medium">{s.subtitle}</p>}
                      </>
                    )}

                    {s.cards && s.type !== 'cover' && (
                      <div className="grid grid-cols-3 gap-2 mt-2">
                        {s.cards.map((c, cIdx) => (
                          <div key={cIdx} className="bg-slate-50 p-2.5 rounded-xl border-2 border-slate-200 text-[10px]">
                            <div className="font-extrabold text-blue-900 mb-1">{c.title}</div>
                            <div className="text-slate-800 leading-tight font-medium">{c.desc}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {s.tableRows && (
                      <table className="w-full text-[10px] border-collapse mt-2">
                        <thead>
                          <tr className="bg-blue-900 text-white font-bold">
                            {s.tableHeaders?.map((th, i) => <th key={i} className="p-1.5">{th}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {s.tableRows.map((r, rI) => (
                            <tr key={rI} className="border-b border-slate-200">
                              {r.map((cell, cI) => <td key={cI} className="p-1.5 text-slate-900 font-semibold">{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>

                  {/* Print Slide Footer */}
                  <div className="border-t-2 border-slate-200 pt-2 flex items-center justify-between text-[10px] text-slate-700 font-bold">
                    <span>Seleksi JPTP 2026 · Maikel Paul Wally, S.Pd., M.Pd</span>
                    <span>Pemerintah Kabupaten Jayapura · Kenambai Umbai</span>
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
                Daftar Slide Presentasi ({activeDeck === 'bkpsdm' ? 'Kepala BKPSDM' : 'Asisten Pemerintahan'} - {slides.length} Slide)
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
