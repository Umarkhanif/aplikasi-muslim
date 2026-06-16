/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { mockUser } from '../../lib/mockData';
import { Flame, Star } from 'lucide-react';
import { useIslamicStore } from '../../lib/store';
import { cn } from '../../lib/utils';

export default function HeroGreeting() {
  const { isLargeFontMode, points, streak, level } = useIslamicStore();

  return (
    <div className="relative pt-6 md:pt-10 pb-8 overflow-hidden md:overflow-visible">
      <div className="absolute -top-10 -left-10 w-64 h-64 bg-accent-teal/5 blur-[100px] rounded-full" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent-gold/5 blur-[120px] rounded-full" />
      
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12">
        <div className="space-y-4 max-w-2xl text-center lg:text-left animate-fade-in">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-accent-teal/5 text-accent-teal border border-accent-teal/10 rounded-full mx-auto lg:ml-0"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal"></span>
            </span>
            <span className="text-[9px] font-black uppercase tracking-[0.3em]">Assalamualaikum, {mockUser.name.split(' ')[0]}!</span>
          </motion.div>
          
          <div className="space-y-3">
            <h1 className={cn(
               "text-3xl xs:text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-[1] text-text-primary",
               isLargeFontMode && "text-4xl xs:text-5xl md:text-8xl"
            )}>
              Niat Adalah <br className="hidden sm:block" />
              <span className="text-accent-teal italic font-serif">Awal Kebaikan.</span>
            </h1>
            <p className="text-xs sm:text-sm md:text-xl text-text-secondary font-medium max-w-lg leading-relaxed opacity-85 text-balance mx-auto lg:ml-0">
              Semoga harimu penuh berkah. Mari kita mulai dengan bismillah untuk setiap aktivitas ibadah hari ini.
            </p>
          </div>
        </div>

        <div className="flex flex-col xs:flex-row items-center justify-center lg:justify-end gap-3 md:gap-6 w-full xs:w-auto">
          <motion.div 
            whileHover={{ y: -3 }}
            className="flex flex-col items-center xs:items-end gap-1.5 p-4 sm:p-6 glass rounded-[2rem] w-full xs:w-[155px] sm:w-[200px] lg:w-[220px] shadow-premium"
          >
             <div className="flex items-center justify-between w-full">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-text-muted">Streak</span>
                <Flame size={14} className="text-accent-teal" />
             </div>
             <div className="text-center xs:text-right">
                <span className="text-3xl sm:text-4xl md:text-5xl font-black text-text-primary font-display">{streak}</span>
                <span className="text-[9px] font-black text-text-muted uppercase tracking-[0.2em] leading-none block mt-0.5">Hari Aktif</span>
             </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -3 }}
            className="flex flex-col items-center xs:items-end gap-1.5 p-4 sm:p-6 glass rounded-[2rem] bg-gradient-to-br from-accent-gold to-amber-600 text-white w-full xs:w-[155px] sm:w-[200px] lg:w-[220px] shadow-premium border-none"
          >
             <div className="flex items-center justify-between w-full">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-75">Point</span>
                <Star size={14} fill="white" />
             </div>
             <div className="text-center xs:text-right">
                <span className="text-2xl sm:text-3xl md:text-4xl font-black font-display">{points.toLocaleString('id-ID')}</span>
                <span className="text-[9px] font-black opacity-75 uppercase tracking-[0.2em] block mt-0.5">Level {level}</span>
             </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
