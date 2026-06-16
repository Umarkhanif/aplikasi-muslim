/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { getNextPrayer, getPrayerSchedule, formatCountdown } from '../../lib/prayerUtils';
import { useIslamicStore } from '../../lib/store';
import { CheckCircle2, CircleDashed, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function PrayerTimer() {
  const { location } = useIslamicStore();
  const [nextPrayer, setNextPrayer] = useState(() => getNextPrayer(location?.lat, location?.lng));
  const [schedule, setSchedule] = useState(() => getPrayerSchedule(location?.lat, location?.lng));
  const [countdown, setCountdown] = useState(() => formatCountdown(nextPrayer.timeISO));

  useEffect(() => {
    const timer = setInterval(() => {
      const next = getNextPrayer(location?.lat, location?.lng);
      setNextPrayer(next);
      setSchedule(getPrayerSchedule(location?.lat, location?.lng));
      setCountdown(formatCountdown(next.timeISO));
    }, 60000); // Update every minute
    return () => clearInterval(timer);
  }, [location]);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6"
    >
      {/* Main Countdown Card */}
      <div className="lg:col-span-5 relative group glass p-8 overflow-hidden rounded-4xl border border-accent-teal/10">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent-teal/5 blur-3xl" />
        <div className="absolute top-4 right-8">
           <span className="text-6xl font-black text-accent-teal/10">NIYYAH</span>
        </div>
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent-teal animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-teal">Upcoming Prayer</span>
          </div>

          <div className="space-y-1">
            <h2 className="text-5xl md:text-6xl font-black tracking-tight text-text-primary">
              {nextPrayer.name}
            </h2>
            <p className="text-text-secondary font-semibold opacity-60">Jangan lupa sholat tepat waktu ya!</p>
          </div>

          <div className="flex items-end gap-3 pt-4">
            <motion.div 
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="bg-accent-teal text-white px-8 py-5 rounded-[2rem] shadow-2xl shadow-accent-teal/30"
            >
              <span className="text-4xl md:text-5xl font-black tracking-tighter tabular-nums">
                {countdown}
              </span>
            </motion.div>
            <div className="pb-4">
              <span className="text-xs font-black uppercase tracking-widest text-text-muted">Lagi</span>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Schedule Strip */}
      <div className="lg:col-span-7 flex flex-col justify-between p-8 glass rounded-4xl border border-indigo/5 bg-gradient-to-br from-white/10 to-accent-indigo/5">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
             <CalendarIcon size={18} className="text-text-muted" />
             <span className="text-xs font-black uppercase tracking-widest text-text-secondary">Jadwal Sholat</span>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-accent-indigo font-black bg-accent-indigo/10 px-3 py-1.5 rounded-full uppercase tracking-tighter">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-indigo animate-pulse-slow" />
            <span>{location ? location.name : "Jakarta"} - 1447 H</span>
          </div>
        </div>
        
        <div className="grid grid-cols-5 gap-3 h-full">
          {schedule.map((prayer) => (
            <div 
              key={prayer.name}
              className={cn(
                "flex flex-col items-center justify-between py-6 px-2 rounded-3xl border transition-all duration-500 group",
                prayer.done 
                  ? "bg-accent-teal/5 border-accent-teal/20 shadow-sm" 
                  : prayer.name === nextPrayer.name
                  ? "bg-white border-accent-gold shadow-xl shadow-accent-gold/10 scale-105 z-10"
                  : "bg-black/[0.02] border-transparent opacity-40 grayscale"
              )}
            >
              <span className={cn(
                "text-[10px] uppercase font-black tracking-[0.2em]",
                prayer.name === nextPrayer.name ? "text-accent-gold" : "text-text-muted/60"
              )}>
                {prayer.name}
              </span>
              
              <div className="relative my-4">
                {prayer.done ? (
                  <div className="p-1.5 bg-accent-teal rounded-xl shadow-inner">
                    <CheckCircle2 size={18} className="text-white" />
                  </div>
                ) : (
                  <CircleDashed size={24} strokeWidth={3} className={cn(
                    prayer.name === nextPrayer.name ? "text-accent-gold animate-spin-slow" : "text-text-muted/20"
                  )} />
                )}
              </div>

              <span className={cn(
                "text-xs font-black tracking-tight",
                prayer.name === nextPrayer.name ? "text-text-primary" : "text-text-muted"
              )}>
                {prayer.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

