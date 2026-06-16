/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import GlassCard from '../components/ui/GlassCard';
import { RotateCcw, ChevronLeft, ChevronRight, Volume2, VolumeX, Sparkles, Target, History } from 'lucide-react';
import { cn } from '../lib/utils';

import SectionHeader from '../components/ui/SectionHeader';

export default function TasbihPage() {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [history, setHistory] = useState<{ count: number; date: string }[]>([]);
  
  const handleTap = useCallback(() => {
    setCount(prev => prev + 1);
    
    // Premium Haptic feedback simulation & Offline Web Audio API sound
    if ("vibrate" in navigator) {
      navigator.vibrate(10);
    }
    
    if (soundEnabled) {
      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.1);
        
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        
        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } catch (e) {
        // Silently fail if AudioContext is not supported
      }
    }
  }, [soundEnabled]);

  const resetCount = () => {
    if (count > 0) {
      setHistory(prev => [{ count, date: new Date().toLocaleTimeString() }, ...prev].slice(0, 5));
    }
    setCount(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        handleTap();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleTap]);

  const progress = (count % target) / target * 100;
  const lapCount = Math.floor(count / target);

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 sm:py-10 flex flex-col items-center justify-center min-h-[80vh] space-y-6 sm:space-y-12">
      <div className="w-full">
        <SectionHeader 
          title="Tasbih Digital" 
          subtitle="Tenangkan hati dan sucikan lisan dengan mengingat-Nya."
          icon={Sparkles}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 w-full items-start">
        {/* Settings Side */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-4 sm:space-y-6 order-2 lg:order-1">
          <GlassCard className="p-5 sm:p-8 space-y-5 sm:space-y-8">
            <div className="space-y-4 text-center md:text-left">
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted flex items-center justify-center md:justify-start gap-2">
                <Target size={14} className="text-accent-teal" />
                Target Putaran
              </h3>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-1.5">
                {[33, 99, 100].map(t => (
                  <button 
                    key={t}
                    onClick={() => setTarget(t)}
                    className={cn(
                      "flex-1 md:flex-none px-3.5 py-1.5 rounded-xl text-xs font-black transition-all border",
                      target === t ? "bg-accent-teal text-white border-accent-teal shadow-lg shadow-accent-teal/20" : "bg-gray-50 text-text-muted border-black/5 hover:border-accent-teal/30"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-black/5 flex items-center justify-between">
              <span className="text-xs font-bold text-text-muted uppercase tracking-widest">Suara</span>
              <button 
                onClick={() => setSoundEnabled(!soundEnabled)}
                className={cn(
                  "p-2.5 rounded-xl transition-all shadow-sm border",
                  soundEnabled ? "bg-accent-indigo/10 text-accent-indigo border-accent-indigo/20" : "bg-gray-50 text-text-muted border-transparent"
                )}
              >
                {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
              </button>
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-2 mb-3">
              <History size={14} />
              Riwayat Sesi
            </h3>
            <div className="space-y-2">
              {history.length === 0 ? (
                <p className="text-[10px] text-text-muted italic">Belum ada aktivitas.</p>
              ) : (
                history.map((h, i) => (
                  <div key={i} className="flex justify-between items-center text-[10px] font-bold py-1.5 border-b border-black/5 last:border-0">
                    <span className="text-text-muted">{h.date}</span>
                    <span className="text-accent-teal">{h.count}x Dzikir</span>
                  </div>
                ))
              )}
            </div>
            
            <div className="mt-3 pt-2.5 border-t border-black/[0.03] flex items-center gap-1.5 text-[8px] font-black uppercase tracking-widest text-text-muted">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span>Penyimpanan Lokal Aktif & Offline 100%</span>
            </div>
          </GlassCard>
        </div>

        {/* Counter Center */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col items-center justify-center space-y-8 sm:space-y-16 order-1 lg:order-2">
          <div className="relative group cursor-pointer" onClick={handleTap}>
            {/* Outer Ring */}
            <div className="absolute inset-0 rounded-full border-6 border-gray-100 shadow-inner group-hover:scale-105 transition-transform duration-500" />
            
            {/* Progress Ring */}
            <svg className="w-52 h-52 xs:w-60 xs:h-60 sm:w-64 sm:h-64 md:w-80 md:h-80 -rotate-90">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                className="text-accent-teal/10"
              />
              <motion.circle
                cx="50%"
                cy="50%"
                r="45%"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                strokeDasharray="100 100"
                strokeDashoffset={100 - progress}
                pathLength="100"
                strokeLinecap="round"
                className="text-accent-teal shadow-2xl"
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              />
            </svg>

            {/* Inner Display */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <motion.span 
                key={count}
                initial={{ scale: 0.8, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-5xl xs:text-6xl sm:text-7xl md:text-9xl font-black tracking-tighter text-text-primary"
              >
                {count}
              </motion.span>
              <div className="flex flex-col items-center gap-0.5">
                <span className="text-[10px] font-bold text-text-muted uppercase tracking-[0.3em]">Total Dzikir</span>
                <div className="flex items-center gap-1.5 px-3 py-0.5 bg-accent-indigo/10 text-accent-indigo rounded-full">
                  <RotateCcw size={8} className="animate-spin-slow" />
                  <span className="text-[9px] font-black">{lapCount} LAP</span>
                </div>
              </div>
            </div>

            {/* Tap Hint Overlay */}
            <AnimatePresence>
              {count === 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="absolute -top-16 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-text-muted font-bold text-xs whitespace-nowrap bg-white/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-black/5"
                >
                  <span className="text-[9px] font-black uppercase tracking-widest">Klik atau tekan</span>
                  <kbd className="px-1.5 py-0.5 bg-text-primary text-white text-[9px] font-black rounded shadow">SPACE</kbd>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={resetCount}
              className="group flex items-center gap-2.5 px-8 py-3.5 bg-white border border-black/5 text-text-primary font-black uppercase tracking-widest text-[9px] rounded-[2rem] hover:border-danger/30 hover:text-danger active:scale-95 transition-all shadow-premium"
            >
              <RotateCcw size={14} className="group-hover:rotate-180 transition-transform duration-500" />
              <span>Reset Ulang</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
