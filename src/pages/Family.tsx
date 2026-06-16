/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import GlassCard from '../components/ui/GlassCard';
import FamilyRanking from '../components/islamic/FamilyRanking';
import { Users, Heart, Share2, MessageCircle, Star, Sword, Target, Award, User } from 'lucide-react';
import { mockFamily } from '../lib/mockData';
import { cn } from '../lib/utils';

export default function FamilyPage() {
  const currentGoal = 7240;
  const targetGoal = 10000;
  const progress = (currentGoal / targetGoal) * 100;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-16">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="p-3 bg-accent-teal/10 rounded-2xl text-accent-teal">
               <Users size={28} />
             </div>
             <span className="label-caps px-4 py-1.5 bg-accent-teal/10 rounded-full">Komunitas Terdekat</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text-primary">Keluarga Shalih</h1>
          <p className="text-text-secondary text-lg font-medium max-w-2xl leading-relaxed">
            Saling menyemangati dalam kebaikan. Di sini, kita berlomba-lomba dalam kebajikan bersama orang-orang tersayang.
          </p>
        </div>
        
        <div className="flex gap-4">
          <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-8 py-4 bg-accent-indigo text-white font-bold rounded-2xl shadow-xl shadow-accent-indigo/20 hover:scale-105 active:scale-95 transition-all">
            <Share2 size={20} />
            <span>Unduh Poster</span>
          </button>
          <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-8 py-4 bg-white border-2 border-black/5 text-text-primary font-bold rounded-2xl hover:border-accent-teal/30 transition-all">
            <MessageCircle size={20} />
            <span>Chat Keluarga</span>
          </button>
        </div>
      </header>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-12">
          <FamilyRanking />
          
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold px-2">Kabar Kebaikan Terbaru</h3>
              <span className="text-sm font-bold text-accent-indigo">Laporan Lengkap</span>
            </div>
            <div className="space-y-4">
              {[
                { name: 'Ayah', action: 'menyelesaikan Tahlil 33x', time: '15 menit lalu', points: '+50', color: 'teal' },
                { name: 'Ibu', action: 'selesai membaca Surah Ar-Rahman', time: '1 jam lalu', points: '+150', color: 'indigo' },
                { name: 'Adik Umar', action: 'Juara 1 Kuis Fiqih Mingguan!', time: '3 jam lalu', points: '+500', color: 'gold' },
              ].map((activity, i) => (
                <GlassCard key={i} className="p-6 flex items-center gap-6 group">
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform",
                    activity.color === 'teal' && "bg-accent-teal/10 text-accent-teal",
                    activity.color === 'indigo' && "bg-accent-indigo/10 text-accent-indigo",
                    activity.color === 'gold' && "bg-accent-gold/10 text-accent-gold",
                  )}>
                    <User size={28} />
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-medium">
                      <span className="text-accent-teal font-bold">{activity.name}</span>
                      <span className="text-text-primary ml-2">{activity.action}</span>
                    </p>
                    <p className="text-xs text-text-muted mt-1 font-bold">{activity.time}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-bold text-success bg-success/10 px-3 py-1 rounded-full">{activity.points}</span>
                    <button className="p-3 hover:bg-danger/10 text-danger rounded-xl transition-all hover:scale-110">
                      <Heart size={20} fill={i === 0 ? "currentColor" : "none"} />
                    </button>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-10">
          <GlassCard className="p-8 bg-gradient-to-br from-accent-gold/20 via-white to-white border-accent-gold/30" glow="gold">
            <div className="flex items-center gap-3 mb-6">
               <div className="p-3 bg-accent-gold/10 rounded-2xl text-accent-gold">
                 <Target size={24} />
               </div>
               <h3 className="text-2xl font-bold">Goal Kolektif</h3>
            </div>
            <p className="text-base text-text-secondary font-medium mb-8">
              "Jika kita mencapai <span className="text-accent-gold font-bold">10.000 Poin</span> minggu ini, kita akan makan malam spesial di luar!" — <span className="italic font-bold">Pesan Ayah</span>
            </p>
            
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-3xl font-bold text-accent-gold">{Math.round(progress)}%</span>
                <span className="text-sm font-bold text-text-muted">{currentGoal.toLocaleString()} / {targetGoal.toLocaleString()}</span>
              </div>
              <div className="h-6 w-full bg-white rounded-full overflow-hidden p-1 shadow-inner border border-black/5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-accent-gold rounded-full shadow-lg"
                />
              </div>
            </div>
          </GlassCard>

          <div className="space-y-6">
            <div className="flex items-center gap-2 px-2 text-accent-indigo font-bold">
              <Award size={20} />
              <h3 className="text-xl">Misi Aktif</h3>
            </div>
            <div className="space-y-3">
              {[
                { title: 'Subuh Berjamaah', days: '5/7 Hari', active: true },
                { title: 'Sedekah Jumat Berkah', days: '2/4 Kali', active: true },
                { title: 'Hafalan Juz 30', days: 'Selesai', active: false },
              ].map((mission, idx) => (
                <div key={idx} className={cn(
                  "p-5 rounded-3xl border-2 flex items-center justify-between transition-all",
                  mission.active ? "bg-white border-black/5 shadow-sm" : "bg-gray-50 border-transparent opacity-60"
                )}>
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-3 h-3 rounded-full animate-pulse",
                      mission.active ? "bg-accent-indigo" : "bg-gray-300"
                    )} />
                    <span className="text-sm font-bold">{mission.title}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted bg-gray-100 px-3 py-1 rounded-full">{mission.days}</span>
                </div>
              ))}
            </div>
            <button className="w-full py-4 bg-gray-50 text-text-muted font-bold rounded-2xl hover:bg-gray-100 transition-all text-sm">
              Buat Misi Baru +
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
