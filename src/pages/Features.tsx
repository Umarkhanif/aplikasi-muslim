/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import GlassCard from '../components/ui/GlassCard';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Sparkles, 
  Trophy, 
  ShieldCheck, 
  Smartphone, 
  Settings, 
  Zap, 
  Heart,
  MessageSquare,
  Repeat,
  Compass,
  Volume2,
  Lock,
  Search,
  Type,
  Moon
} from 'lucide-react';
import { cn } from '../lib/utils';

import SectionHeader from '../components/ui/SectionHeader';

export default function FeaturesPage() {
  const mainFeatures = [
    {
      title: "Dashboard Ibadah Pintar",
      description: "Visualisasi progres ibadah harian dengan grafik modern dan sistem poin kebaikan yang memotivasi.",
      icon: LayoutDashboard,
      color: "text-accent-teal",
      bg: "bg-accent-teal/10",
      highlights: ["Track Progress", "Goal Setting", "Poin Kebaikan"]
    },
    {
      title: "Ekosistem Keluarga Shalih",
      description: "Berlomba-lomba dalam kebaikan bersama keluarga dengan sistem ranking transparan & misi kolektif.",
      icon: Users,
      color: "text-accent-indigo",
      bg: "bg-accent-indigo/10",
      highlights: ["Family Ranking", "Misi Bersama", "Chat Keluarga"]
    },
    {
      title: "Kurikulum Pintar Niyyah",
      description: "Materi belajar Adab, Doa, dan Fiqih yang dikemas seperti petualangan game untuk anak dan dewasa.",
      icon: BookOpen,
      color: "text-accent-gold",
      bg: "bg-accent-gold/10",
      highlights: ["Misi Belajar", "Kuis Interaktif", "Video Edukasi"]
    },
    {
      title: "Eksplor Al-Quran Modern",
      description: "Pengalaman membaca Al-Quran yang bersih dengan navigasi cepat, audio qari, dan pencarian pintar.",
      icon: Compass,
      color: "text-accent-teal",
      bg: "bg-accent-teal/10",
      highlights: ["Audio Player", "Smart Search", "Mushaf View"]
    },
    {
      title: "Benteng Muslim & Tasbih",
      description: "Dzikir pagi-petang yang terbimbing dan tasbih digital untuk ketenangan batin setiap hari.",
      icon: ShieldCheck,
      color: "text-accent-gold",
      bg: "bg-accent-gold/10",
      highlights: ["Dzikir Pagi/Petang", "Digital Tasbih", "Track Target"]
    },
    {
      title: "Penunjuk Kiblat Presisi",
      description: "Temukan arah Ka'bah dimanapun kamu berada dengan bantuan sensor kompas modern.",
      icon: Compass, // Note: was using Navigation before but Compass fits well too
      color: "text-accent-indigo",
      bg: "bg-accent-indigo/10",
      highlights: ["High Precision", "Auto-Calibration", "Location Aware"]
    }
  ];

  const microFeatures = [
    { icon: Zap, title: "SRS System", desc: "Sistem pengulangan otomatis untuk menjaga hafalanmu." },
    { icon: Trophy, title: "Gamifikasi", desc: "Dapatkan badge unik dan naikkan level ibadahmu." },
    { icon: Heart, title: "Daily Dzikir", desc: "Panduan dzikir pagi dan petang dengan UI yang menenangkan." },
    { icon: Type, title: "Large Font Mode", desc: "Ramah mata dengan opsi teks besar untuk kenyamanan baca." },
    { icon: Moon, title: "Aksesibilitas", desc: "Mendukung penggunaan harian dalam kondisi cahaya apapun." },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-20">
      <header className="space-y-6">
        <SectionHeader 
          title="Seluruh Kekuatan Niyyah" 
          subtitle="Temukan bagaimana kami menggabungkan tradisi islami dengan teknologi modern."
          icon={Sparkles}
        />
      </header>

      {/* Main Features Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {mainFeatures.map((feature, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
          >
            <GlassCard className="p-8 h-full flex flex-col gap-6 group" glow={idx % 2 === 0 ? "indigo" : "teal"}>
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center transition-all bg-white border border-black/5 group-hover:scale-110 shadow-sm", feature.color)}>
                <feature.icon size={28} strokeWidth={2} />
              </div>
              
              <div className="space-y-3">
                <h3 className="text-2xl font-black text-text-primary tracking-tight">{feature.title}</h3>
                <p className="text-text-secondary text-sm font-medium leading-[1.6] opacity-80">{feature.description}</p>
              </div>

              <div className="mt-auto flex flex-wrap gap-2 pt-4 border-t border-black/[0.03]">
                {feature.highlights.map((h, i) => (
                  <span key={i} className="px-3 py-1 bg-black/[0.03] text-[9px] uppercase font-black tracking-widest text-text-muted/70 rounded-full border border-transparent hover:border-black/5 transition-all">
                    {h}
                  </span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </section>

      {/* Micro Features */}
      <section className="space-y-10">
        <SectionHeader 
          title="Sentuhan Detail" 
          subtitle="Fitur kecil yang membuat perubahan besar dalam ibadah harianmu."
          icon={Zap}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {microFeatures.map((m, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
            >
              <GlassCard className="p-6 flex gap-5 items-start group" hoverEffect={false}>
                <div className="p-3 bg-white border border-black/5 rounded-[1.25rem] text-text-muted group-hover:text-accent-indigo shadow-sm transition-all group-hover:scale-110">
                  <m.icon size={20} strokeWidth={2.5} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-black text-sm text-text-primary uppercase tracking-tight">{m.title}</h4>
                  <p className="text-xs text-text-secondary font-medium leading-relaxed opacity-70">{m.desc}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Future Roadmap / Call to Action */}
      <GlassCard className="p-12 bg-gradient-to-br from-accent-indigo via-accent-indigo/90 to-accent-indigo p-1 text-center" glow="indigo">
        <div className="bg-white/5 backdrop-blur-3xl rounded-[2.5rem] p-12 text-white space-y-8">
          <div className="mx-auto w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mb-4">
            <Repeat size={40} className="animate-spin-slow" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">Terus Berinovasi untuk Umat</h2>
          <p className="text-white/80 text-xl max-w-2xl mx-auto font-medium">
            Niyyah adalah aplikasi wakaf yang akan terus berkembang. Nantikan fitur integrasi Smart Watch dan Pelaporan Zakat Otomatis segera.
          </p>
          <div className="flex justify-center gap-6">
            <button className="px-10 py-4 bg-white text-accent-indigo font-bold rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all">
              Hubungi Tim Kami
            </button>
            <button className="px-10 py-4 bg-white/10 border border-white/20 text-white font-bold rounded-2xl hover:bg-white/20 transition-all">
              Saran Fitur
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
