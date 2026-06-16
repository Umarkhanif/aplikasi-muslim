/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function SRSBanner() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative p-6 sm:p-10 rounded-4xl sm:rounded-5xl overflow-hidden glass border-black/[0.02]"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-accent-teal/5 via-accent-indigo/5 to-transparent pointer-events-none" />
      
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-8 relative z-10">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8 text-center sm:text-left">
          <div className="p-5 bg-gradient-to-br from-accent-teal to-teal-700 rounded-3xl text-white shadow-xl shadow-accent-teal/20 transform -rotate-3">
            <Sparkles size={32} strokeWidth={2.5} />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent-teal">Daily Review Goal</span>
            <h3 className="text-3xl sm:text-4xl font-black text-text-primary tracking-tight">Lanjutkan Hafalanmu, Akhi.</h3>
            <p className="text-sm sm:text-lg text-text-secondary font-medium max-w-md">Ada <span className="text-accent-teal font-black">87 ayat & doa</span> yang menunggu untuk kamu ulas hari ini.</p>
          </div>
        </div>
        
        <button className="flex items-center justify-center gap-3 px-10 py-5 bg-text-primary text-white font-black rounded-3xl hover:bg-black active:scale-95 transition-all shadow-2xl shadow-black/20 text-xs uppercase tracking-widest group">
          Mulai Murojaah Sekarang 
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Decorative pulse border */}
      <motion.div 
        animate={{ scale: [1, 1.01, 1], opacity: [0.1, 0.3, 0.1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 border-4 border-accent-teal/10 rounded-5xl pointer-events-none"
      />
    </motion.div>
  );
}

