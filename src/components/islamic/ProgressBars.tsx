/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { mockProgress } from '../../lib/mockData';
import CircularProgress from '../ui/CircularProgress';
import { cn } from '../../lib/utils';
import * as LucideIcons from 'lucide-react';
import { Brain, Heart, Sparkles, Zap, Star } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

export default function ProgressBars() {
  return (
    <GlassCard className="p-5 sm:p-8 md:p-12 overflow-hidden" glow="none">
      <div className="space-y-6 sm:space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-black/[0.03] pb-4 sm:pb-8">
          <div>
            <h3 className="text-xl xs:text-2xl sm:text-3xl font-black tracking-tight text-text-primary">Monitor Ibadah</h3>
            <p className="text-xs font-medium text-text-muted mt-0.5">Cek progres kualitas imanmu hari ini.</p>
          </div>
          <div className="flex items-center">
             <div className="px-3 py-1 bg-accent-teal/5 text-accent-teal rounded-xl text-[9px] font-black uppercase tracking-widest border border-accent-teal/10">
                Ramadan Mode
             </div>
          </div>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-10 lg:gap-16">
          {/* Levels Progress (Takes 2 cols) */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-black tracking-[0.3em] text-accent-indigo">Level Capaian</span>
              <p className="text-xs text-text-muted">Progres menuju tingkatan selanjutnya.</p>
            </div>
            <div className="space-y-4 sm:space-y-6">
              {mockProgress.levels.map((level) => (
                <div key={level.name} className="space-y-2">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] uppercase tracking-[0.2em] font-black text-text-primary">{level.name}</span>
                    <span className="text-[10px] font-black text-accent-indigo tabular-nums">{level.percent}%</span>
                  </div>
                  <div className="h-2 w-full bg-black/[0.03] rounded-full overflow-hidden p-0.5 shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${level.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
                      className={cn(
                        "h-full rounded-full",
                        level.color === 'teal' && "bg-accent-teal shadow-[0_0_10px_rgba(13,148,136,0.3)]",
                        level.color === 'indigo' && "bg-accent-indigo shadow-[0_0_10px_rgba(67,56,202,0.3)]",
                        level.color === 'gold' && "bg-accent-gold shadow-[0_0_10px_rgba(180,83,9,0.3)]"
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Breakdown (Takes 3 cols) */}
          <div className="lg:col-span-3 space-y-6 sm:space-y-8">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-black tracking-[0.3em] text-accent-teal">Potensi Ibadah</span>
              <p className="text-xs text-text-muted">Statistik performa setiap aspek ibadah.</p>
            </div>
            <div className="grid grid-cols-2 xs:grid-cols-3 gap-y-6 sm:gap-y-8 gap-x-3 sm:gap-x-4">
              {mockProgress.skills.map((skill) => {
                const Icon = (LucideIcons as any)[skill.icon] || LucideIcons.Zap;
                
                return (
                  <div key={skill.name} className="flex flex-col items-center gap-3 sm:gap-5 group">
                    <div className="relative">
                      <CircularProgress 
                        percent={skill.percent} 
                        size={80} 
                        strokeWidth={5}
                        color={skill.percent > 80 ? "var(--color-accent-teal)" : skill.percent > 50 ? "var(--color-accent-indigo)" : "var(--color-accent-gold)"}
                      >
                        <div className="text-text-primary group-hover:scale-110 group-hover:text-accent-teal transition-all duration-300">
                          <Icon size={20} strokeWidth={2} />
                        </div>
                      </CircularProgress>
                      {/* Glow Effect */}
                      <div className="absolute inset-0 bg-accent-teal/5 rounded-full blur-xl scale-110 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="text-center space-y-0.5">
                      <p className="text-[9px] uppercase font-black tracking-widest text-text-primary leading-tight">
                        {skill.name}
                      </p>
                      <span className="text-[9px] font-black text-text-muted tabular-nums">{skill.percent}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </GlassCard>
  );
}
