/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { Quote, Sparkles, Share2, Clipboard, Star } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function DailyHadith() {
  const hadith = {
    text: "Barang siapa yang menempuh suatu jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan menuju surga.",
    source: "HR. Muslim",
    topic: "Ilmu & Keberkahan"
  };

  return (
    <GlassCard className="overflow-hidden group min-h-[350px]" glow="gold">
      <div className="flex flex-col md:flex-row h-full">
        <div className="md:w-1/4 bg-accent-gold p-8 md:p-10 flex flex-row md:flex-col justify-center items-center text-white text-center gap-4 sm:gap-6 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-[size:24px_24px]" />
          <motion.div 
            whileHover={{ rotate: 12, scale: 1.1 }}
            className="relative z-10 p-4 sm:p-5 bg-white/20 rounded-2xl sm:rounded-[2rem] backdrop-blur-3xl shadow-2xl group-hover:shadow-white/20 transition-all duration-500 shrink-0"
          >
            <Quote size={20} sm:size={28} />
          </motion.div>
          <div className="relative z-10 space-y-1 text-left md:text-center">
            <span className="text-[9px] font-black uppercase tracking-[0.3em] sm:tracking-[0.5em] opacity-80 block">Inspirasi Pagi</span>
            <h3 className="text-base sm:text-xl font-black tracking-tight leading-tight">{hadith.topic}</h3>
          </div>
        </div>
        
        <div className="flex-1 p-8 sm:p-10 md:p-14 flex flex-col justify-between space-y-8 sm:space-y-12 bg-white/30 backdrop-blur-3xl relative">
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none hidden sm:block">
             <Star size={120} fill="currentColor" className="text-accent-gold" />
          </div>

          <div className="space-y-6 sm:space-y-8 relative z-10">
            <div className="flex items-center gap-4">
              <div className="h-[2px] w-8 sm:w-12 bg-accent-gold/20 rounded-full" />
              <div className="flex items-center gap-2 text-accent-gold">
                <Sparkles size={14} />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Sabda Rasulullah ﷺ</span>
              </div>
            </div>
            
            <div className="space-y-2">
               <p className="text-xl sm:text-2xl md:text-4xl font-serif text-text-primary leading-[1.3] text-balance">
                  <span className="text-accent-gold opacity-30 select-none">"</span>
                  {hadith.text}
                  <span className="text-accent-gold opacity-30 select-none">"</span>
               </p>
            </div>

            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-accent-gold opacity-20" />
               <p className="text-[10px] sm:text-[11px] font-black text-text-muted uppercase tracking-[0.2em]">{hadith.source}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 relative z-10">
            <button className="flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-accent-gold/5 hover:bg-accent-gold/10 text-accent-gold rounded-xl sm:rounded-[1.5rem] transition-all text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] shadow-sm active:scale-95 border border-accent-gold/10">
              <Share2 size={14} sm:size={16} />
              Bagikan Kebaikan
            </button>
            <button className="flex items-center justify-center gap-3 px-6 sm:px-8 py-3 sm:py-4 glass hover:bg-white rounded-xl sm:rounded-[1.5rem] transition-all text-[10px] sm:text-[11px] font-black text-text-secondary uppercase tracking-[0.2em] shadow-sm active:scale-95 border-black/[0.03]">
              <Clipboard size={14} sm:size={16} className="text-accent-teal" />
              Salin Teks
            </button>
          </div>
        </div>

      </div>
    </GlassCard>
  );
}
