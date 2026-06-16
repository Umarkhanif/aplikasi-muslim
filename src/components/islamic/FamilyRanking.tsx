/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { mockFamily } from '../../lib/mockData';
import { useIslamicStore } from '../../lib/store';
import { cn } from '../../lib/utils';
import { Info, Sword, BarChart2, User } from 'lucide-react';

export default function FamilyRanking() {
  const { isPrivateMode, isOnline, isSimulatedOffline } = useIslamicStore();
  const isCurrentlyOnline = isOnline && !isSimulatedOffline;

  return (
    <section className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="label-caps px-4 py-1 bg-accent-gold/10 rounded-full">Papan Kebaikan Keluarga</span>
          <div className="flex items-center gap-2 text-sm text-text-secondary font-medium">
            <Info size={16} className="text-accent-indigo" />
            <span>Hanya keluargamu saja yang bisa melihat ini ya!</span>
          </div>
        </div>
        
        <p className="text-lg italic font-medium text-accent-gold bg-accent-gold/5 px-4 py-2 rounded-2xl border border-accent-gold/10">
          "Wah, Ayah hebat sekali! Yuk, kita susul!"
        </p>
      </div>

      {!isCurrentlyOnline && (
        <div className="flex items-start gap-3 p-4 bg-amber-50/80 backdrop-blur-sm border border-amber-500/10 rounded-2xl text-amber-800 text-[11px] font-medium leading-relaxed">
          <Info size={16} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Berkarya Offline: </span>
            Poin ibadah pribadimu dicatat secara lokal dengan aman di perangkat. Papan peringkat keluarga di atas dibekukan sementara dan akan disinkronkan otomatis begitu kembali online.
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {mockFamily.map((person) => {
          const isBlurred = isPrivateMode && !person.isCurrentUser;
          
          return (
            <motion.div 
              key={person.name}
              whileHover={{ x: 5 }}
              className={cn(
                "flex flex-col sm:flex-row items-center gap-4 p-5 rounded-3xl border transition-all",
                person.isCurrentUser 
                  ? "bg-accent-teal/5 border-accent-teal/20 shadow-premium" 
                  : "bg-white border-black/[0.03] shadow-premium"
              )}
            >
              <div className="flex items-center gap-4 w-full sm:w-auto flex-1">
                <div className={cn(
                  "flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl text-xs sm:text-lg font-black shadow-sm shrink-0",
                  person.rank === 1 ? "bg-accent-gold text-white" : 
                  person.rank === 2 ? "bg-accent-teal/20 text-accent-teal" :
                  "bg-gray-100 text-text-muted"
                )}>
                  {person.rank}
                </div>
                
                <div className="flex items-center gap-3 sm:gap-4 flex-1">
                  <div className={cn(
                    "w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-inner shrink-0",
                    person.rank === 1 ? "bg-accent-gold/10 text-accent-gold" : "bg-gray-50 text-text-muted"
                  )}>
                    <User size={20} sm:size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className={cn(
                      "text-sm sm:text-base font-black tracking-tight transition-all duration-500 truncate",
                      isBlurred && "blur-md opacity-20",
                      person.isCurrentUser ? "text-accent-teal" : "text-text-primary"
                    )}>
                      {person.name} {person.isCurrentUser && "(Kamu)"}
                    </h5>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 flex-1 max-w-[100px] bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-accent-gold" 
                          style={{ width: `${(person.points / 4500) * 100}%` }} 
                        />
                      </div>
                      <span className={cn(
                        "text-[10px] sm:text-xs font-black text-accent-gold transition-all duration-500 shrink-0",
                        isBlurred && "blur-md opacity-20"
                      )}>
                        {person.points.toLocaleString()} PT
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 w-full sm:w-auto justify-end border-t sm:border-t-0 border-black/[0.03] pt-3 sm:pt-0">
                {!person.isCurrentUser && (
                  <>
                    <button className="flex-1 sm:flex-none p-3 bg-accent-teal/5 text-accent-teal rounded-xl hover:bg-accent-teal hover:text-white transition-all">
                      <Sword size={18} />
                    </button>
                    <button className="flex-1 sm:flex-none p-3 bg-gray-50 text-text-muted rounded-xl hover:bg-gray-100 transition-all">
                      <BarChart2 size={18} />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

