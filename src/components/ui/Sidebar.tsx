/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { Home, BookOpen, Brain, Users, Settings, LogOut, Menu, X, Star, Sparkles, Hash, Navigation, ShieldCheck, Book, Coins, HeartHandshake } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useIslamicStore } from '../../lib/store';
import { cn } from '../../lib/utils';
import GlassCard from './GlassCard';

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen } = useIslamicStore();
  const location = useLocation();

  const navItems = [
    { name: 'Beranda', path: '/', icon: Home, color: 'text-accent-teal' },
    { name: 'Belajar', path: '/learn', icon: Brain, color: 'text-accent-indigo' },
    { name: 'Dzikir', path: '/dzikir', icon: ShieldCheck, color: 'text-accent-gold' },
    { name: 'Tasbih', path: '/tasbih', icon: Hash, color: 'text-accent-teal' },
    { name: 'Kiblat', path: '/qibla', icon: Navigation, color: 'text-accent-indigo' },
    { name: 'Infaq', path: '/infaq', icon: HeartHandshake, color: 'text-accent-teal' },
    { name: 'Zakat', path: '/zakat', icon: Coins, color: 'text-accent-teal' },
    { name: 'Doa', path: '/doa', icon: Book, color: 'text-accent-gold' },
    { name: 'Al-Quran', path: '/quran', icon: BookOpen, color: 'text-accent-gold' },
    { name: 'Keluarga', path: '/family', icon: Users, color: 'text-accent-teal' },
    { name: 'Fitur', path: '/features', icon: Sparkles, color: 'text-accent-indigo' },
    { name: 'Pengaturan', path: '/settings', icon: Settings, color: 'text-text-muted' },
  ];

  return (
    <>
      {/* Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Sidebar */}
      <aside className={cn(
        "fixed lg:sticky top-0 left-0 h-full lg:h-screen w-72 bg-white/80 backdrop-blur-3xl border-r border-black/[0.03] z-50 transition-transform duration-300 flex flex-col",
        sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
      )}>
        <div className="p-8 shrink-0">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-4 group">
              <div className="w-11 h-11 bg-accent-teal rounded-2xl flex items-center justify-center text-white shadow-xl shadow-accent-teal/20 group-hover:rotate-6 transition-transform">
                <Star fill="currentColor" size={24} />
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tight text-text-primary leading-tight">Niyyah</h2>
                <p className="text-[10px] uppercase font-black tracking-[0.3em] text-accent-teal">Premium</p>
              </div>
            </Link>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 text-text-muted hover:bg-gray-100 rounded-xl"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-hide py-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-4 px-5 py-3.5 rounded-2xl font-bold transition-all relative group",
                  isActive 
                    ? "text-accent-teal" 
                    : "text-text-secondary hover:text-accent-teal"
                )}
              >
                {isActive && (
                  <motion.div 
                    layoutId="active-bg"
                    className="absolute inset-0 bg-accent-teal/5 rounded-2xl border border-accent-teal/10"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <item.icon 
                  size={20} 
                  strokeWidth={isActive ? 2.5 : 2}
                  className={cn("relative z-10 transition-colors", isActive ? "text-accent-teal" : "text-text-muted group-hover:text-accent-teal")} 
                />
                <span className="relative z-10 text-sm tracking-tight">{item.name}</span>
                {isActive && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="relative z-10 ml-auto w-1 h-5 rounded-full bg-accent-teal"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 shrink-0 border-t border-black/[0.03] space-y-6">
          <div className="p-5 bg-gradient-to-br from-bg-base to-white border border-black/[0.03] rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-black uppercase tracking-[0.3em] text-text-muted">Target Tahajjud</span>
              <span className="text-[10px] font-black text-accent-teal">85%</span>
            </div>
            <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "85%" }}
                className="h-full bg-accent-teal shadow-[0_0_8px_rgba(13,148,136,0.5)]" 
              />
            </div>
          </div>

          <button className="flex items-center gap-4 px-5 py-4 w-full text-danger font-bold hover:bg-danger/5 rounded-2xl transition-all group">
            <LogOut size={18} strokeWidth={2.5} className="group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm tracking-tight">Keluarkan Akun</span>
          </button>
        </div>
      </aside>
    </>
  );
}
