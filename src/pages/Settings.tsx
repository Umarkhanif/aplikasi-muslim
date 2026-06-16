/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import GlassCard from '../components/ui/GlassCard';
import SettingsDrawer from '../components/islamic/SettingsDrawer';
import { User, Shield, Key, Bell, CreditCard, ChevronRight, Mail, Phone, MapPin, Globe } from 'lucide-react';
import { mockUser } from '../lib/mockData';
import { cn } from '../lib/utils';

type SettingsTab = 'Profile' | 'Security' | 'Notifications' | 'Billing';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('Profile');

  const tabs = [
    { id: 'Profile', name: 'Profil Saya', icon: User },
    { id: 'Security', name: 'Keamanan', icon: Shield },
    { id: 'Notifications', name: 'Notifikasi', icon: Bell },
    { id: 'Billing', name: 'Langganan', icon: CreditCard },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12">
      <header className="space-y-2">
        <span className="label-caps px-4 py-1 bg-gray-100 rounded-full">Pusat Kendali</span>
        <h1 className="text-4xl font-bold tracking-tight text-text-primary">Akun & Pengaturan</h1>
        <p className="text-text-secondary font-medium max-w-2xl">
          Atur pengalaman serumu di Niyyah sesuai keinginanmu dan pastikan datamu aman.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0">
          {tabs.map((item) => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id as SettingsTab)}
              className={cn(
                "flex items-center gap-4 min-w-max lg:w-full p-4 rounded-2xl font-bold transition-all",
                activeTab === item.id 
                  ? "bg-accent-teal text-white shadow-lg shadow-accent-teal/20" 
                  : "text-text-secondary hover:bg-white border border-transparent hover:border-black/5"
              )}
            >
              <item.icon size={20} />
              <span className="text-sm">{item.name}</span>
            </button>
          ))}
        </aside>

        <main className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {activeTab === 'Profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <GlassCard className="p-8 flex flex-col md:flex-row items-center gap-10">
                  <div className="relative group">
                    <div className="w-32 h-32 bg-accent-teal/10 rounded-3xl flex items-center justify-center text-accent-teal shadow-inner group-hover:scale-105 transition-transform">
                      <User size={64} strokeWidth={1.5} />
                    </div>
                    <button className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-lg border border-black/5 text-accent-teal hover:scale-110 transition-transform">
                      <Key size={16} />
                    </button>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-3xl font-bold text-text-primary">{mockUser.name}</h3>
                    <p className="text-text-secondary font-medium mb-6">ahmad.fauzan@email.com</p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                      <button className="text-xs font-bold px-6 py-3 bg-accent-teal text-white rounded-2xl shadow-lg shadow-accent-teal/10 hover:scale-105 active:scale-95 transition-all">Edit Profil</button>
                      <button className="text-xs font-bold px-6 py-3 bg-white border-2 border-black/5 rounded-2xl hover:border-accent-teal/30 transition-all">Ganti Foto</button>
                    </div>
                  </div>
                </GlassCard>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { label: 'Email', value: 'ahmad.fauzan@email.com', icon: Mail },
                    { label: 'Telepon', value: '+62 812 3456 7890', icon: Phone },
                    { label: 'Lokasi', value: 'Jakarta, Indonesia', icon: MapPin },
                    { label: 'Bahasa', value: 'Bahasa Indonesia (Utama)', icon: Globe },
                  ].map((info) => (
                    <GlassCard key={info.label} className="p-6 flex items-center gap-4">
                      <div className="p-3 bg-gray-50 rounded-2xl text-text-muted">
                        <info.icon size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold tracking-widest text-text-muted">{info.label}</p>
                        <p className="text-sm font-bold">{info.value}</p>
                      </div>
                    </GlassCard>
                  ))}
                </div>

                <SettingsDrawer />
              </motion.div>
            )}

            {activeTab === 'Security' && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <h4 className="text-xl font-bold px-2">Keamanan & Akses</h4>
                <div className="space-y-4">
                  {[
                    { title: 'Ubah Kata Sandi', desc: 'Terakhir diubah 3 bulan lalu', icon: Key },
                    { title: 'Autentikasi Dua Faktor', desc: 'Amankan akunmu dengan kode SMS/Email', icon: Shield },
                    { title: 'Perangkat Terhubung', desc: 'Lihat di mana saja kamu login', icon: Globe },
                  ].map((item) => (
                    <button key={item.title} className="flex items-center justify-between w-full p-6 bg-white border-2 border-black/5 rounded-3xl hover:border-accent-teal/20 transition-all group">
                      <div className="flex items-center gap-6">
                        <div className="p-4 bg-gray-50 rounded-2xl group-hover:bg-accent-teal/10 group-hover:text-accent-teal transition-all">
                          <item.icon size={24} />
                        </div>
                        <div className="text-left">
                          <p className="text-lg font-bold">{item.title}</p>
                          <p className="text-sm text-text-muted font-medium">{item.desc}</p>
                        </div>
                      </div>
                      <ChevronRight className="text-text-muted group-hover:text-accent-teal transition-colors" size={24} />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'Notifications' && (
              <motion.div
                key="notif"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="py-12 text-center bg-white border-2 border-dashed border-gray-200 rounded-3xl"
              >
                <Bell className="mx-auto mb-4 text-accent-indigo" size={48} />
                <h3 className="text-2xl font-bold mb-2">Pilih yang Ingin Kamu Dengar</h3>
                <p className="text-text-secondary font-medium mb-6">Atur pengingat sholat, streak, dan laporan mingguan.</p>
                <div className="max-w-md mx-auto text-left px-8 space-y-4">
                   <p className="text-xs font-bold text-text-muted uppercase tracking-widest text-center">Settings diaktifkan otomatis di Profile Tab</p>
                </div>
              </motion.div>
            )}

            {activeTab === 'Billing' && (
              <motion.div
                key="billing"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-12 text-center bg-accent-gold/10 border-2 border-accent-gold/20 rounded-3xl"
              >
                <CreditCard className="mx-auto mb-4 text-accent-gold" size={48} />
                <h3 className="text-2xl font-bold mb-2">Gratis Selamanya!</h3>
                <p className="text-text-secondary font-medium mb-8">Niyyah adalah aplikasi wakaf produktif untuk umat. Semua fitur terbuka untukmu.</p>
                <button className="px-8 py-3 bg-accent-gold text-white font-bold rounded-2xl shadow-lg">Pelajari Tentang Kami</button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
