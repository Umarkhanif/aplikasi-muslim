/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useIslamicStore } from '../../lib/store';
import { cn } from '../../lib/utils';
import { Wifi, WifiOff, CheckCircle2, XCircle, Info, Database, Zap } from 'lucide-react';

export default function ConnectionStatus() {
  const { isOnline, isSimulatedOffline, setSimulatedOffline } = useIslamicStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isAppOnline = isOnline && !isSimulatedOffline;

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Mini connection badge */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center gap-2 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all shadow-premium border",
          isAppOnline
            ? "bg-emerald-50 text-emerald-700 border-emerald-500/10 hover:bg-emerald-100/50"
            : "bg-amber-50 text-amber-700 border-amber-500/10 hover:bg-amber-100/50 animate-pulse-slow"
        )}
      >
        <div className="relative flex h-2 w-2">
          {isAppOnline && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          )}
          <span className={cn(
            "relative inline-flex rounded-full h-2 w-2",
            isAppOnline ? "bg-emerald-500" : "bg-amber-500"
          )}></span>
        </div>
        <span className="hidden xs:inline">{isAppOnline ? "Online" : "Mode Offline"}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-0 mt-3 w-80 bg-white/95 backdrop-blur-xl border border-black/5 rounded-[2.5rem] p-6 shadow-giant z-50 text-text-primary"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-black/[0.03]">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "p-2 rounded-xl flex items-center justify-center",
                  isAppOnline ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                )}>
                  {isAppOnline ? <Wifi size={16} /> : <WifiOff size={16} />}
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider">Metrik Koneksi</h4>
                  <p className="text-[9px] text-text-muted font-bold uppercase tracking-widest">
                    {isAppOnline ? "Sistem Tersambung" : "Sistem Berdikari"}
                  </p>
                </div>
              </div>
              <div className="text-[10px] font-black text-text-muted/60">
                {isSimulatedOffline ? "SIMULASI" : "AKTIF"}
              </div>
            </div>

            {/* Explainer */}
            <p className="text-[10px] leading-relaxed text-text-secondary font-medium py-3 text-justify">
              Niyyah beroperasi secara hibrida. Ibadah personal Anda tetap berjalan lancar 100% tanpa internet. Saat online, data peringkat keluarga akan tersinkronisasi.
            </p>

            {/* Offline vs Online Features List */}
            <div className="space-y-4 py-3 bg-black/[0.01] p-3 rounded-2xl border border-black/[0.02]">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-text-muted block">Aktivitas & Kapabilitas:</span>
              
              <div className="space-y-2.5">
                {/* Offline-ready list */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                    <span className="font-bold text-text-secondary text-[11px]">Tasbih & Dzikir Lokal</span>
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Ready</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                    <span className="font-bold text-text-secondary text-[11px]">Al-Quran & Doa</span>
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Ready</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                    <span className="font-bold text-text-secondary text-[11px]">Waktu Sholat (Formula GPS)</span>
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Ready</span>
                </div>

                {/* Online-only list */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    {isAppOnline ? (
                      <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                    ) : (
                      <XCircle size={13} className="text-amber-500 shrink-0" />
                    )}
                    <span className={cn(
                      "font-bold text-[11px]",
                      isAppOnline ? "text-text-secondary" : "text-text-muted"
                    )}>Leaderboard Keluarga</span>
                  </div>
                  <span className={cn(
                    "text-[8px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded",
                    isAppOnline ? "text-emerald-600 bg-emerald-50" : "text-amber-600 bg-amber-50"
                  )}>
                    {isAppOnline ? "Online" : "Perlu Net"}
                  </span>
                </div>
              </div>
            </div>

            {/* Toggle Simulate Action */}
            <div className="pt-4 space-y-3">
              <button
                onClick={() => {
                  setSimulatedOffline(!isSimulatedOffline);
                }}
                className={cn(
                  "w-full py-3.5 px-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 flex items-center justify-center gap-2 border",
                  isSimulatedOffline
                    ? "bg-text-primary text-white border-transparent shadow-lg shadow-text-primary/20"
                    : "bg-white border-black/5 text-text-primary hover:bg-gray-50 hover:border-black/10"
                )}
              >
                <Database size={12} />
                <span>
                  {isSimulatedOffline ? "Kembali Ke Online Asli" : "Simulasikan Offline"}
                </span>
              </button>
              
              <div className="text-[8px] text-text-muted text-center uppercase tracking-widest font-black leading-none py-1">
                {isSimulatedOffline 
                  ? "Aplikasi disetel paksa ke mode offline" 
                  : `Koneksi fisik terdeteksi: ${isOnline ? "Online" : "Offline"}`}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
