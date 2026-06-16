/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { Calendar as CalendarIcon, Menu, Bell, User } from 'lucide-react';
import { useIslamicStore } from '../../lib/store';
import { useLocation } from 'react-router-dom';
import ConnectionStatus from './ConnectionStatus';

export default function TopBar() {
  const { setSidebarOpen } = useIslamicStore();
  const location = useLocation();

  const getPageTitle = (path: string) => {
    switch (path) {
      case '/': return 'Dashboard';
      case '/learn': return 'Pusat Ilmu';
      case '/tasbih': return 'Tasbih Digital';
      case '/quran': return 'Al-Quran';
      case '/family': return 'Keluarga';
      case '/settings': return 'Pengaturan';
      case '/features': return 'Fitur';
      case '/dzikir': return 'Benteng Muslim';
      case '/qibla': return 'Penunjuk Kiblat';
      case '/doa': return 'Pustaka Doa';
      case '/zakat': return 'Kalkulator Zakat';
      case '/infaq': return 'Jembatan Infaq';
      default: return 'Niyyah';
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full px-4 md:px-8 py-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4 pointer-events-auto">
          <button 
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-3 glass rounded-2xl text-text-primary active:scale-95 transition-all shadow-premium"
          >
            <Menu size={20} />
          </button>
          <div className="hidden md:flex items-center gap-4 glass px-6 py-3 rounded-2xl">
            <div className="w-8 h-8 rounded-xl bg-accent-teal/5 flex items-center justify-center text-accent-teal">
               <CalendarIcon size={16} strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black leading-tight uppercase tracking-[0.2em] text-text-primary">15 Mei 2026</span>
              <span className="text-[9px] font-bold text-accent-teal uppercase tracking-[0.2em]">28 Syawal 1447 H</span>
            </div>
          </div>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 pointer-events-none hidden sm:block">
           <motion.div 
            key={location.pathname}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass px-10 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] text-text-primary whitespace-nowrap shadow-premium border-black/[0.02]"
           >
             {getPageTitle(location.pathname)}
           </motion.div>
        </div>

        <div className="flex items-center gap-4 pointer-events-auto">
          <ConnectionStatus />
          <button className="p-3 glass rounded-2xl text-text-muted hover:text-accent-indigo active:scale-95 transition-all relative group shadow-premium">
            <Bell size={20} strokeWidth={2} />
            <span className="absolute top-3 right-3 w-2 h-2 bg-danger rounded-full ring-4 ring-white" />
          </button>
          <button className="flex items-center gap-2 p-1.5 glass rounded-2xl hover:border-accent-teal/30 transition-all shadow-premium border-black/[0.02]">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-teal to-teal-700 flex items-center justify-center text-white overflow-hidden shadow-lg shadow-accent-teal/20">
               <User size={18} strokeWidth={2.5} />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
