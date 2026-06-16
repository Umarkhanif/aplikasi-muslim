/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { useIslamicStore } from '../../lib/store';
import { cn } from '../../lib/utils';
import { Bell, Flame, Users, Brain, Shield, Type, Lock } from 'lucide-react';
import PrivacyToggle from '../ui/PrivacyToggle';
import GlassCard from '../ui/GlassCard';

export default function SettingsDrawer() {
  const { settings, updateSetting, isLargeFontMode, toggleLargeFont } = useIslamicStore();

  const options = [
    { key: 'prayerReminder', label: 'Notifikasi Sholat', desc: 'Ingatkan tepat waktu di setiap jadwal.', icon: Bell },
    { key: 'streakAlert', label: 'Waspada Streak', desc: 'Beritahu sebelum streak-mu terputus.', icon: Flame },
    { key: 'familyNotif', label: 'Keluarga', desc: 'Progress bersama keluarga inti.', icon: Users },
  ];

  return (
    <section className="space-y-10 group">
      <div className="flex items-center justify-between px-2">
        <div className="space-y-1">
           <h3 className="text-2xl font-black tracking-tight text-text-primary">Preferensi Akun</h3>
           <p className="text-xs font-medium text-text-muted">Personalisasi pengalaman ibadah digitalmu.</p>
        </div>
        <PrivacyToggle />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Basic Toggles */}
        {options.map((opt) => (
          <GlassCard key={opt.key} className="p-6 flex items-start gap-5 group/card" hoverEffect={false}>
            <div className="p-3 bg-gray-50 rounded-2xl group-hover/card:bg-accent-teal/10 group-hover/card:text-accent-teal transition-all shadow-sm">
                <opt.icon size={20} strokeWidth={2.5} />
            </div>
            
            <div className="flex-1 space-y-3">
               <div>
                  <h4 className="text-sm font-black text-text-primary uppercase tracking-tight">{opt.label}</h4>
                  <p className="text-[10px] font-medium text-text-muted leading-relaxed opacity-70">{opt.desc}</p>
               </div>
               
               <button 
                onClick={() => updateSetting(opt.key as any, !settings[opt.key as keyof typeof settings])}
                className={cn(
                  "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                  settings[opt.key as keyof typeof settings] ? "bg-accent-teal" : "bg-gray-200"
                )}
              >
                <span 
                  className={cn(
                    "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out",
                    settings[opt.key as keyof typeof settings] ? "translate-x-5" : "translate-x-0"
                  )}
                />
              </button>
            </div>
          </GlassCard>
        ))}

        {/* Large Font Mode */}
        <GlassCard className="p-6 flex items-start gap-5 group/card" hoverEffect={false}>
          <div className="p-3 bg-gray-50 rounded-2xl group-hover/card:bg-accent-indigo/10 group-hover/card:text-accent-indigo transition-all shadow-sm">
              <Type size={20} strokeWidth={2.5} />
          </div>
          
          <div className="flex-1 space-y-3">
             <div>
                <h4 className="text-sm font-black text-text-primary uppercase tracking-tight">Focus Read Mode</h4>
                <p className="text-[10px] font-medium text-text-muted leading-relaxed opacity-70">Memperbesar teks untuk kemudahan membaca.</p>
             </div>
             
             <button 
              onClick={toggleLargeFont}
              className={cn(
                "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                isLargeFontMode ? "bg-accent-indigo" : "bg-gray-200"
              )}
            >
              <span 
                className={cn(
                  "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out",
                  isLargeFontMode ? "translate-x-5" : "translate-x-0"
                )}
              />
            </button>
          </div>
        </GlassCard>

        {/* Identity & Security Placeholder */}
        <div className="flex items-center justify-between p-6 glass border-dashed border-2 opacity-40 rounded-[2.5rem] bg-gray-50/50">
          <div className="flex items-center gap-4 text-text-muted">
            <div className="p-3 bg-gray-100 rounded-2xl">
              <Lock size={20} />
            </div>
            <div>
               <span className="text-[9px] uppercase tracking-[0.3em] font-black block">Phase 2 Sync</span>
               <span className="text-[9px] font-bold">Cloud Encryption</span>
            </div>
          </div>
          <div className="px-3 py-1 bg-black/5 rounded-full">
             <Shield size={12} className="text-text-muted" />
          </div>
        </div>
      </div>
    </section>
  );
}
