/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { mockBadges } from '../../lib/mockData';
import { cn } from '../../lib/utils';
import { Lock } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export default function BadgeShelf() {
  return (
    <section className="space-y-6">
      <span className="label-caps">Pencapaian Berkilau</span>
      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {mockBadges.map((badge) => {
          const Icon = (LucideIcons as any)[badge.icon] || LucideIcons.Award;
          
          return (
            <motion.div 
              key={badge.id}
              whileHover={{ scale: 1.1, rotate: 2 }}
              className={cn(
                "relative flex flex-col items-center justify-center p-4 aspect-square rounded-2xl border transition-all duration-300 group transition-all",
                badge.unlocked 
                  ? "bg-white border-black/5 hover:border-accent-gold/40 hover:shadow-xl hover:shadow-accent-gold/5" 
                  : "bg-gray-50 border-black/[0.02] opacity-40 grayscale"
              )}
            >
              <div className={cn(
                "p-3 rounded-xl mb-2 transition-all group-hover:scale-110",
                badge.unlocked ? "text-accent-gold bg-accent-gold/5" : "text-text-muted"
              )}>
                <Icon size={24} strokeWidth={1.5} />
              </div>
              <span className="text-[10px] text-center font-bold uppercase tracking-widest leading-tight text-text-secondary">
                {badge.label}
              </span>
              
              {!badge.unlocked && (
                <div className="absolute inset-0 flex items-center justify-center bg-gray-50/20 backdrop-blur-[1px] rounded-2xl">
                  <Lock size={12} className="text-text-muted" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
