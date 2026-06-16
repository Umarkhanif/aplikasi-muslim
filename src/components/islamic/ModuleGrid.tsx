/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { mockModules } from '../../lib/mockData';
import GlassCard from '../ui/GlassCard';
import * as Icons from 'lucide-react';
import { cn } from '../../lib/utils';

interface ModuleGridProps {
  onModuleSelect?: (moduleId: string) => void;
}

export default function ModuleGrid({ onModuleSelect }: ModuleGridProps) {
  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between">
        <span className="label-caps px-4 py-1.5 bg-accent-indigo/10 rounded-full">Kegiatan Seru</span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockModules.map((module) => {
          // Dynamic icon resolver
          const Icon = (Icons as any)[module.icon] || Icons.HelpCircle;
          
          return (
            <div 
              key={module.id}
              onClick={() => onModuleSelect?.(module.id)}
              className="cursor-pointer"
            >
              <GlassCard 
                glow={module.color as any}
                className="p-8 flex items-start gap-6 group hover:rotate-1 transition-all h-full"
              >
                <div className={cn(
                  "p-5 rounded-2xl transition-all duration-300 group-hover:scale-110",
                  module.color === 'teal' && "bg-accent-teal/10 text-accent-teal shadow-lg shadow-accent-teal/5",
                  module.color === 'indigo' && "bg-accent-indigo/10 text-accent-indigo shadow-lg shadow-accent-indigo/5",
                  module.color === 'gold' && "bg-accent-gold/10 text-accent-gold shadow-lg shadow-accent-gold/5"
                )}>
                  <Icon size={32} />
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xl font-bold tracking-tight">{module.title}</h4>
                    {module.alertCount && (
                      <span className="flex items-center justify-center w-6 h-6 bg-danger text-white text-xs font-bold rounded-full shadow-lg shadow-danger/20">
                        {module.alertCount}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary font-medium leading-relaxed">{module.subtitle}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-50 rounded-full text-xs font-bold text-text-muted">
                      <Icons.Clock size={14} /> <span>{module.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1 bg-accent-gold/10 rounded-full text-xs font-bold text-accent-gold">
                      <Icons.Zap size={14} /> <span>+{module.points} Poin Saja!</span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          );
        })}
      </div>
    </section>
  );
}

