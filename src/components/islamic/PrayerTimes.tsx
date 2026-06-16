/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { Clock, MapPin, ChevronRight, Bell, BellOff, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import GlassCard from '../ui/GlassCard';
import { getPrayerSchedule, getNextPrayer } from '../../lib/prayerUtils';
import { useIslamicStore } from '../../lib/store';

export default function PrayerTimes() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { location } = useIslamicStore();
  const [schedule, setSchedule] = useState(() => getPrayerSchedule(location?.lat, location?.lng));
  const [nextPrayer, setNextPrayer] = useState(() => getNextPrayer(location?.lat, location?.lng));
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      setSchedule(getPrayerSchedule(location?.lat, location?.lng));
      setNextPrayer(getNextPrayer(location?.lat, location?.lng));
    }, 1000);
    return () => clearInterval(timer);
  }, [location]);

  return (
    <div className="relative group">
      <div className="absolute -inset-4 bg-gradient-to-r from-accent-teal/5 to-accent-indigo/5 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      <GlassCard className="relative p-0 overflow-hidden" glow="none">
        <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-black/[0.04]">
          {/* Hero Section */}
          <div className="w-full lg:w-1/3 p-8 md:p-10 flex flex-col justify-between items-start bg-gradient-to-br from-white/50 to-bg-base">
            <div className="space-y-4 md:space-y-6 w-full lg:w-auto">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-black/[0.03] rounded-2xl shadow-sm">
                <MapPin size={14} className="text-accent-teal" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-text-primary">{location ? location.name : "Jakarta, ID"}</span>
              </div>
              
              <div className="space-y-1 py-1.5 px-3 bg-black/[0.02] border border-black/5 rounded-xl">
                <div className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-widest text-emerald-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Kalku Offline Aktif</span>
                </div>
                <p className="text-[8px] text-[7px] text-text-muted leading-none font-bold uppercase tracking-widest">
                  Formula Astronomika Perangkat
                </p>
              </div>

              <div className="space-y-1">
                <h2 className="text-6xl md:text-7xl font-black tracking-tighter text-text-primary tabular-nums">
                  {currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                </h2>
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full bg-accent-teal animate-pulse" />
                   <p className="text-[10px] font-black text-text-muted uppercase tracking-[0.3em]">{currentTime.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                </div>
              </div>
            </div>
            
            <button className="hidden lg:flex mt-10 items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-accent-indigo hover:opacity-70 transition-opacity">
              Panduan Detail
              <ChevronRight size={14} />
            </button>
          </div>

          {/* Times Grid */}
          <div className="w-full lg:w-2/3 p-4 sm:p-6 md:p-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-white/30 backdrop-blur-3xl">
            {schedule.map((t, idx) => {
              const isNext = t.name === nextPrayer.name;
              const isPast = t.done;
              
              return (
              <motion.div 
                key={t.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className={cn(
                  "p-5 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] flex flex-col justify-between gap-4 sm:gap-6 transition-all duration-500 relative overflow-hidden group/item",
                  isNext 
                    ? "bg-accent-teal text-white shadow-2xl shadow-accent-teal/20 scale-[1.02] sm:scale-[1.03] z-10 border-none" 
                    : isPast
                    ? "bg-black/[0.02] border border-transparent grayscale"
                    : "bg-white border border-black/[0.04] hover:border-accent-teal/30 shadow-premium"
                )}
              >
                {isNext && (
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="absolute -top-10 -right-10 w-32 h-32 bg-white/20 rounded-full blur-2xl" 
                  />
                )}
                
                <div className="flex justify-between items-start relative z-10">
                  <span className={cn(
                    "text-[10px] uppercase font-black tracking-[0.2em]",
                    isNext ? "opacity-70" : "text-text-muted"
                  )}>
                    {t.name}
                  </span>
                  {isNext ? (
                    <Bell size={14} className="animate-bounce" />
                  ) : isPast ? (
                    <CheckCircle2 size={14} />
                  ) : (
                    <BellOff size={14} className="opacity-20" />
                  )}
                </div>

                <div className="relative z-10">
                  <span className="text-3xl font-black tracking-tight tabular-nums">
                    {t.time}
                  </span>
                  {isNext && (
                    <div className="text-[9px] font-black uppercase tracking-widest mt-1 opacity-70">Akan Datang</div>
                  )}
                </div>
              </motion.div>
            )})}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
