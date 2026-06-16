/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { mockStats, mockPrayerToday } from '../../lib/mockData';
import GlassCard from '../ui/GlassCard';
import { TrendingUp, Activity, AlertCircle, Calendar, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function StatsGrid() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
      <GlassCard 
        className="p-6 sm:p-8 flex flex-col justify-between min-h-[220px] relative overflow-hidden group"
        glow="teal"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-teal/5 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-accent-teal/10 transition-colors" />
        
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent-teal/5 flex items-center justify-center text-accent-teal border border-accent-teal/10 shrink-0">
                  <Activity size={18} />
                </div>
                <div>
                   <span className="text-[9px] font-black uppercase tracking-[0.2em] text-accent-teal">Produktif</span>
                   <p className="text-[8px] font-bold text-text-muted uppercase tracking-widest leading-none">Skor</p>
                </div>
              </div>
              <div className="px-2 py-0.5 bg-success/10 text-success rounded-full border border-success/10 flex items-center gap-1 shrink-0">
                 <TrendingUp size={8} />
                 <span className="text-[8px] font-black tracking-widest">+12%</span>
              </div>
            </div>

            <div className="flex items-baseline gap-2">
              <h3 className="text-5xl font-black tracking-tighter text-text-primary leading-none tabular-nums">
                {mockStats.sholatConsistency.value}
              </h3>
              <div className="space-y-0.5">
                 <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => <Sparkles key={i} size={10} className={cn("text-accent-gold", i > 4 && "opacity-20")} fill={i <= 4 ? "currentColor" : "none"} />)}
                 </div>
                 <p className="text-[10px] font-bold text-text-secondary">Konsisten!</p>
              </div>
            </div>
          </div>
          
          <div className="pt-4 space-y-2">
             <div className="flex justify-between items-center">
                <span className="text-[9px] font-black uppercase tracking-[0.1em] text-text-muted text-nowrap">Sholat hari ini</span>
                <span className="text-[9px] font-black text-accent-teal uppercase tracking-widest tabular-nums">5/5</span>
             </div>
             <div className="flex gap-1.5 h-2 w-full bg-black/[0.03] rounded-full overflow-hidden p-0.5 shadow-inner">
              {mockPrayerToday.schedule.map((p, i) => (
                <div 
                  key={i}
                  className={cn(
                    "flex-1 rounded-full",
                    p.done ? "bg-accent-teal" : "bg-gray-200"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Accuracy Gauge */}
      <GlassCard className="p-6 sm:p-8 group relative overflow-hidden" glow="indigo">
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-accent-indigo/5 rounded-full blur-2xl group-hover:bg-accent-indigo/10 transition-colors" />
        
        <div className="flex flex-col h-full justify-between items-start relative z-10">
          <div className="w-10 h-10 rounded-xl bg-accent-indigo/5 flex items-center justify-center text-accent-indigo border border-accent-indigo/10 mb-4 transition-transform group-hover:scale-110">
            <TrendingUp size={20} />
          </div>
          
          <div className="space-y-3">
            <div className="space-y-0.5">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-accent-indigo">Akurasi Dzikir</span>
              <h3 className="text-4xl font-black tracking-tight text-text-primary tabular-nums">{mockStats.dzikirAccuracy.value}</h3>
            </div>
            
            <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-success/5 text-success rounded-lg border border-success/10">
              <span className="text-[8px] font-black tracking-widest uppercase">{mockStats.dzikirAccuracy.trend}</span>
              <Activity size={8} />
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Review Alert */}
      <GlassCard className="p-6 sm:p-8 group relative overflow-hidden" glow="gold">
        <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-accent-gold/5 rounded-full blur-2xl group-hover:bg-accent-gold/10 transition-colors" />
        
        <div className="flex flex-col h-full justify-between items-start relative z-10">
          <div className="w-10 h-10 rounded-xl bg-accent-gold/5 flex items-center justify-center text-accent-gold border border-accent-gold/10 mb-4 transition-transform group-hover:-rotate-12">
            <AlertCircle size={20} />
          </div>
          
          <div className="space-y-3">
            <div className="space-y-0.5">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-accent-gold">Recall Review</span>
              <h3 className="text-4xl font-black tracking-tight text-accent-gold tabular-nums">{mockStats.srsAlert.value}</h3>
            </div>
            <p className="text-[9px] text-text-muted uppercase tracking-[0.1em] font-black leading-tight">
              Menunggu <br /> Diulas
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Milestone Card */}
      <GlassCard className="p-6 sm:p-8 bg-gradient-to-br from-text-primary to-slate-800 text-white relative overflow-hidden group border-none">
        <div className="flex flex-col h-full justify-between relative z-10">
          <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-accent-teal border border-white/10 mb-4">
            <Calendar size={20} />
          </div>
          <div className="space-y-2">
            <div className="space-y-0.5">
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-accent-teal">Ramadan Capaian</span>
              <h3 className="text-4xl font-black tracking-tight tabular-nums">{mockStats.weeklyTarget.value}</h3>
            </div>
            <div className="inline-flex px-2 py-0.5 bg-accent-teal/20 text-accent-teal rounded-lg border border-accent-teal/20 text-[8px] font-black uppercase tracking-[0.1em]">
              Target Oke!
            </div>
          </div>
        </div>
      </GlassCard>
    </section>
  );
}
