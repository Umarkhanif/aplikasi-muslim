/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sun, Moon, ChevronRight, ChevronLeft, CheckCircle2, 
  RotateCcw, Share2, List, Play, Check, Copy, Flame
} from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import SectionHeader from '../components/ui/SectionHeader';
import { cn } from '../lib/utils';
import { DZIKIR_MASSIVE_DATA } from '../lib/doaDzikirData';
import { ShieldCheck } from 'lucide-react';

export default function DzikirPage() {
  const [mode, setMode] = useState<'morning' | 'evening'>('morning');
  const [viewStyle, setViewStyle] = useState<'interactive' | 'list'>('interactive');
  
  // Interactive mode states
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentCount, setCurrentCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  
  // Copy state tracker
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const playlist = DZIKIR_MASSIVE_DATA[mode];
  const currentDzikir = playlist[currentIndex] || playlist[0];
  const totalInMode = playlist.length;

  const handleNext = () => {
    if (currentCount < currentDzikir.count) {
      setCurrentCount(prev => prev + 1);
    } else {
      if (currentIndex < totalInMode - 1) {
        setCurrentIndex(prev => prev + 1);
        setCurrentCount(0);
      } else {
        setIsFinished(true);
      }
    }
  };

  const handleManualCounterClick = () => {
    if (currentCount < currentDzikir.count) {
      setCurrentCount(prev => prev + 1);
    }
  };

  const reset = () => {
    setCurrentIndex(0);
    setCurrentCount(0);
    setIsFinished(false);
  };

  const shareDzikir = (text: string, translation: string) => {
    const formatted = `${text}\n\nArtinya: "${translation}"\n\n- Dzikir ${mode === 'morning' ? 'Pagi' : 'Petang'} Niyyah App`;
    if (navigator.share) {
      navigator.share({
        title: `Dzikir ${mode === 'morning' ? 'Pagi' : 'Petang'}`,
        text: formatted
      }).catch(err => console.log(err));
    } else {
      navigator.clipboard.writeText(formatted);
      alert("Teks dzikir disalin ke papan klip!");
    }
  };

  const copyToClipboard = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-12 min-h-[85vh] flex flex-col justify-start">
      <header className="space-y-6">
        <SectionHeader 
          title="Benteng Muslim" 
          subtitle="Lindungi pagi dan sore harimu dengan dzikir-dzikir terpilih sunnah Rasulullah ﷺ."
          icon={ShieldCheck}
        />
        
        {/* Tab Controls For Morning/Sore and Layout representation */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 bg-white/40 p-4 rounded-[2rem] border border-black/[0.03] shadow-premium">
          {/* Morning / Evening Selection */}
          <div className="flex p-1 bg-gray-100/60 backdrop-blur-sm rounded-2xl border border-black/5 w-full sm:w-auto">
            <button 
              onClick={() => { setMode('morning'); reset(); }}
              className={cn(
                "flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black transition-all uppercase tracking-widest",
                mode === 'morning' ? "bg-white text-accent-gold shadow-md" : "text-text-muted hover:bg-white/40"
              )}
            >
              <Sun size={14} className="text-accent-gold" />
              Pagi
            </button>
            <button 
              onClick={() => { setMode('evening'); reset(); }}
              className={cn(
                "flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black transition-all uppercase tracking-widest",
                mode === 'evening' ? "bg-white text-accent-indigo shadow-md" : "text-text-muted hover:bg-white/40"
              )}
            >
              <Moon size={14} className="text-accent-indigo" />
              Petang
            </button>
          </div>

          {/* Dual style buttons (Interactive vs Regular list reading) */}
          <div className="flex p-1 bg-gray-100/60 backdrop-blur-sm rounded-2xl border border-black/5 w-full sm:w-auto">
            <button 
              onClick={() => setViewStyle('interactive')}
              className={cn(
                "flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition-all uppercase tracking-wider",
                viewStyle === 'interactive' ? "bg-white text-accent-teal shadow-md" : "text-text-muted hover:bg-white/40"
              )}
            >
              <Play size={14} />
              Interaktif
            </button>
            <button 
              onClick={() => setViewStyle('list')}
              className={cn(
                "flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black transition-all uppercase tracking-wider",
                viewStyle === 'list' ? "bg-white text-accent-teal shadow-md" : "text-text-muted hover:bg-white/40"
              )}
            >
              <List size={14} />
              Daftar Lengkap ({playlist.length})
            </button>
          </div>
        </div>
      </header>

      {/* RENDER DUAL STYLES */}
      <div className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {viewStyle === 'interactive' ? (
            // INTERACTIVE MODE
            !isFinished ? (
              <motion.div 
                key={`${mode}-interactive-${currentIndex}`}
                initial={{ opacity: 0, scale: 0.97, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.03, y: -15 }}
                transition={{ duration: 0.25 }}
                className="w-full space-y-6"
              >
                <GlassCard className="p-8 md:p-14 space-y-8 text-center" glow={mode === 'morning' ? 'gold' : 'indigo'}>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] text-text-muted">
                    <span>Bagian {currentIndex + 1} dari {totalInMode}</span>
                    <div className="flex gap-1.5 bg-gray-100/50 p-1 rounded-full px-2.5">
                      <span className="text-text-secondary mr-1">Target: {currentDzikir.count}x</span>
                      {[...Array(currentDzikir.count)].map((_, i) => (
                        <div key={i} className={cn(
                          "w-2.5 h-2.5 rounded-full transition-all self-center",
                          i < currentCount ? "bg-accent-teal scale-110" : "bg-gray-200"
                        )} />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-6">
                     <p dir="rtl" className="font-amiri text-3xl md:text-4xl leading-[2] text-text-primary text-center font-medium">
                      {currentDzikir.arabic}
                     </p>
                     
                     {currentDzikir.latin && (
                       <p className="text-xs font-bold text-accent-gold leading-relaxed max-w-2xl mx-auto italic">
                         {currentDzikir.latin}
                       </p>
                     )}
                     
                     <p className="text-text-secondary text-sm font-medium leading-relaxed max-w-2xl mx-auto border-t border-black/[0.02] pt-4">
                      "{currentDzikir.translation}"
                     </p>

                     {currentDzikir.source && (
                       <div className="text-[10px] text-text-muted uppercase tracking-widest font-black pt-2 flex items-center justify-center gap-1.5">
                         <Flame size={12} className="text-accent-gold" />
                         Sumber: {currentDzikir.source}
                       </div>
                     )}
                  </div>

                  <div className="space-y-4">
                    {/* HUGE TAP BUTTON COUNTER */}
                    <button 
                      onClick={handleManualCounterClick}
                      className={cn(
                        "w-full py-8 rounded-3xl text-2xl font-black transition-all active:scale-95 shadow-xl relative overflow-hidden group select-none",
                        currentCount < currentDzikir.count 
                          ? "bg-accent-teal text-white shadow-accent-teal/15 hover:bg-accent-teal/95" 
                          : "bg-emerald-500 text-white shadow-emerald-500/15"
                      )}
                    >
                      <div className="absolute inset-0 bg-white/5 opacity-0 group-active:opacity-100 transition-opacity" />
                      <span className="block font-black uppercase text-xs tracking-widest text-white/70 mb-1">
                        Ketuk Layar untuk Berdzikir
                      </span>
                      <span className="text-3xl font-black tracking-tight">
                        {currentCount} / {currentDzikir.count}
                      </span>
                    </button>

                    <div className="flex gap-3">
                      <button 
                        onClick={() => shareDzikir(currentDzikir.arabic, currentDzikir.translation)}
                        className="flex-1 py-3 border border-black/5 rounded-2xl text-[10px] font-black uppercase tracking-widest bg-white text-text-secondary hover:bg-gray-50 flex items-center justify-center gap-2"
                      >
                        <Share2 size={12} /> Bagikan Dzikir
                      </button>

                      {currentCount >= currentDzikir.count && (
                        <button 
                          onClick={() => {
                            if (currentIndex < totalInMode - 1) {
                              setCurrentIndex(prev => prev + 1);
                              setCurrentCount(0);
                            } else {
                              setIsFinished(true);
                            }
                          }}
                          className="flex-1 py-3 rounded-2xl text-[10px] bg-accent-gold text-white font-black uppercase tracking-widest hover:opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-accent-gold/15"
                        >
                          {currentIndex < totalInMode - 1 ? 'Lanjut' : 'Selesai'} <ChevronRight size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ) : (
              <motion.div 
                key="finished-congratulations"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-8 py-10"
              >
                <div className="w-28 h-28 bg-success/10 text-success rounded-[2.5rem] flex items-center justify-center mx-auto shadow-xl shadow-success/10">
                  <CheckCircle2 size={56} strokeWidth={1.5} />
                </div>
                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl font-black text-text-primary">Maha Suci Allah, Selesai!</h2>
                  <p className="text-text-secondary font-medium text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                    Alhamdulillah, Anda telah menyelesaikan seluruh rangkaian dzikir sunnah di waktu <b>{mode === 'morning' ? 'Pagi hari' : 'Petang hari'}</b>. Semoga dilindungi Allah sepanjang hari.
                  </p>
                </div>
                <div className="flex gap-4 justify-center">
                  <button onClick={reset} className="flex items-center gap-2 px-8 py-4 bg-white border-2 border-black/5 rounded-2xl text-xs font-black uppercase tracking-wider hover:bg-gray-50 transition-all select-none">
                    <RotateCcw size={16} /> Ulangi
                  </button>
                  <button 
                    onClick={() => shareDzikir(`Aku baru saja menyelesaikan Dzikir ${mode === 'morning' ? 'Pagi' : 'Petang'} menggunakan Niyyah App.`, "Mari bentengi diri kita dengan dzikir pagi dan petang.")}
                    className="flex items-center gap-2 px-8 py-4 bg-accent-teal text-white rounded-2xl text-xs font-black uppercase tracking-wider shadow-lg shadow-accent-teal/15 hover:scale-105 transition-all select-none"
                  >
                    <Share2 size={16} /> Bagikan
                  </button>
                </div>
              </motion.div>
            )
          ) : (
            // LIST VIEW (Daftar Lengkap)
            <motion.div 
              key={`${mode}-list`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              {playlist.map((dzikir, idx) => {
                const isCopied = copiedId === dzikir.id;
                return (
                  <GlassCard key={dzikir.id} className="p-6 sm:p-8 space-y-6" glow="indigo">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-text-muted">
                      <span>Dzikir Bagian {idx + 1}</span>
                      <span className="px-2.5 py-1 bg-gray-50 text-accent-teal border border-black/5 rounded-lg font-bold">
                        Ulangi: {dzikir.count} Kali
                      </span>
                    </div>

                    <div className="space-y-5 text-right">
                      <p dir="rtl" className="font-amiri text-2xl sm:text-3xl leading-[2] text-text-primary font-medium">
                        {dzikir.arabic}
                      </p>
                      
                      {dzikir.latin && (
                        <p className="text-left text-xs font-semibold text-accent-gold italic leading-relaxed">
                          {dzikir.latin}
                        </p>
                      )}

                      <p className="text-left text-xs sm:text-sm text-text-secondary leading-relaxed border-l-2 border-black/5 pl-4 py-0.5">
                        {dzikir.translation}
                      </p>

                      {dzikir.source && (
                        <p className="text-left text-[9px] text-text-muted font-black uppercase tracking-widest">
                          Referensi: {dzikir.source}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-3 pt-4 border-t border-black/[0.04]">
                      <button 
                        onClick={() => copyToClipboard(dzikir.id, `${dzikir.arabic}\n\nArtinya:\n${dzikir.translation}`)}
                        className="flex items-center gap-1 text-[10px] font-black text-text-muted uppercase tracking-widest hover:text-accent-indigo"
                      >
                        {isCopied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                        {isCopied ? 'Tersalin' : 'Salin'}
                      </button>
                      <button 
                        onClick={() => shareDzikir(dzikir.arabic, dzikir.translation)}
                        className="flex items-center gap-1 text-[10px] font-black text-text-muted uppercase tracking-widest hover:text-accent-indigo"
                      >
                        <Share2 size={12} /> Bagikan
                      </button>
                    </div>
                  </GlassCard>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* FOOTER NAV INTERACTIVE */}
      {viewStyle === 'interactive' && totalInMode > 0 && !isFinished && (
        <div className="flex justify-between items-center pt-8 border-t border-black/5 select-none">
           <button 
            disabled={currentIndex === 0}
            onClick={() => { setCurrentIndex(prev => prev - 1); setCurrentCount(0); }}
            className="flex items-center gap-2 text-xs font-bold text-text-muted disabled:opacity-30"
           >
             <ChevronLeft size={18} /> Sebelumnya
           </button>
           <button 
            onClick={() => {
              if (currentIndex < totalInMode - 1) {
                setCurrentIndex(prev => prev + 1);
                setCurrentCount(0);
              } else {
                setIsFinished(true);
              }
            }}
            className="flex items-center gap-2 text-xs font-bold text-text-muted hover:text-text-primary"
           >
             Lewati / Lanjut <ChevronRight size={18} />
           </button>
        </div>
      )}
    </div>
  );
}
