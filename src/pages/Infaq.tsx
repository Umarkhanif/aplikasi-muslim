/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import { HeartHandshake, Image as ImageIcon, Users, MapPin, Calendar, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { cn } from '../lib/utils';

const REPORTS = [
  {
    id: 1,
    title: "Air Bersih untuk Desa Kekeringan",
    location: "Gunung Kidul, DIY",
    date: "12 Mei 2026",
    image: "/assets/images/infaq_water.png",
    desc: "Penyaluran 5 tangki air bersih untuk warga yang terdampak kekeringan panjang."
  },
  {
    id: 2,
    title: "Sembako Lansia Dhuafa",
    location: "Semarang, Jawa Tengah",
    date: "8 Mei 2026",
    image: "/assets/images/infaq_food.png",
    desc: "Pembagian 100 paket sembako untuk lansia dan dhuafa di pinggiran kota."
  },
  {
    id: 3,
    title: "Renovasi Kelas Madrasah",
    location: "Bogor, Jawa Barat",
    date: "1 Mei 2026",
    image: "/assets/images/infaq_school.png",
    desc: "Tahap awal renovasi atap dan penyediaan karpet baru untuk pengajian anak-anak."
  }
];

export default function InfaqPage() {
  const [amount, setAmount] = useState<number | ''>('');
  const quickAmounts = [10000, 25000, 50000, 100000];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-16">
      <header className="flex flex-col md:flex-row items-center justify-between gap-10">
        <div className="flex-1 space-y-6 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-accent-teal/10 text-accent-teal rounded-full text-xs font-bold uppercase tracking-widest"
          >
            <HeartHandshake size={16} />
            Program Infaq Niyyah
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-text-primary">Jadilah Jembatan Kebaikan Bersama Kami</h1>
          <p className="text-text-secondary text-lg font-medium leading-relaxed max-w-2xl">
            Dana yang kamu infaq-kan akan langsung saya salurkan kepada mereka yang membutuhkan. Kami memastikan transparansi penuh melalui dokumentasi lapangan yang bisa kamu lihat di bawah ini.
          </p>
          
          <div className="flex items-center gap-8 pt-4 justify-center md:justify-start">
             {[
               { icon: Users, label: "2.500+", sub: "Penerima Manfaat" },
               { icon: MapPin, label: "12", sub: "Titik Lokasi" }
             ].map((stat, i) => (
               <div key={i} className="space-y-1">
                 <div className="flex items-center gap-2 text-text-primary font-black text-2xl">
                   <stat.icon className="text-accent-teal" size={20} />
                   {stat.label}
                 </div>
                 <p className="text-xs font-bold text-text-muted uppercase tracking-widest">{stat.sub}</p>
               </div>
             ))}
          </div>
        </div>

        <GlassCard className="w-full md:w-[450px] p-8 space-y-8" glow="teal">
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-text-primary">Infaq Sekarang</h3>
            <p className="text-sm text-text-muted">Pilih atau masukkan nominal infaq terbaikmu.</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {quickAmounts.map(val => (
              <button 
                key={val}
                onClick={() => setAmount(val)}
                className={cn(
                  "py-3 rounded-xl text-xs font-bold border-2 transition-all",
                  amount === val ? "bg-accent-teal text-white border-accent-teal" : "bg-gray-50 text-text-muted border-transparent hover:border-accent-teal/30"
                )}
              >
                Rp {val.toLocaleString('id-ID')}
              </button>
            ))}
          </div>

          <div className="space-y-4">
             <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-text-muted">Rp</span>
                <input 
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  placeholder="Nominal Lainnya"
                  className="w-full pl-12 pr-6 py-4 bg-gray-50 border-2 border-transparent focus:border-accent-teal/30 focus:bg-white rounded-2xl outline-none font-bold transition-all"
                />
             </div>
             
             <button className="w-full py-4 bg-accent-teal text-white font-bold rounded-2xl shadow-xl shadow-accent-teal/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
               Tunaikan Kebaikan <ArrowRight size={18} />
             </button>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-text-muted font-bold justify-center">
             <CheckCircle2 size={12} className="text-success" />
             Sistem Pembayaran Aman & Terverifikasi
          </div>
        </GlassCard>
      </header>

      {/* Reports Section */}
      <section className="space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-l-4 border-accent-indigo pl-8">
           <div className="space-y-2">
             <h2 className="text-3xl font-bold text-text-primary">Laporan Penyaluran</h2>
             <p className="text-text-secondary font-medium text-lg">Dokumentasi hasil amanah infaq kamu yang telah kami salurkan.</p>
           </div>
           <button className="flex items-center gap-2 text-sm font-bold text-accent-indigo hover:translate-x-1 transition-transform">
              Lihat Semua Laporan <ArrowRight size={18} />
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {REPORTS.map((item, idx) => (
             <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
             >
               <GlassCard className="overflow-hidden group" glow="indigo">
                 <div className="h-56 overflow-hidden relative">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                       <span className="flex items-center gap-2 text-white font-bold text-xs">
                          <ImageIcon size={14} /> Lihat Detail Foto
                       </span>
                    </div>
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-accent-indigo rounded-full shadow-sm">
                       {item.date}
                    </div>
                 </div>
                 
                 <div className="p-6 space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-text-muted uppercase tracking-widest">
                       <MapPin size={10} className="text-accent-indigo" />
                       {item.location}
                    </div>
                    <div>
                       <h3 className="text-xl font-bold text-text-primary group-hover:text-accent-indigo transition-colors">{item.title}</h3>
                       <p className="text-sm text-text-secondary leading-relaxed mt-2 line-clamp-2">
                         {item.desc}
                       </p>
                    </div>
                    <div className="pt-4 border-t border-black/5 flex items-center justify-between">
                       <span className="text-[10px] font-bold text-success uppercase tracking-widest">Selesai Disalurkan</span>
                       <button className="p-2 bg-gray-50 rounded-lg text-text-muted hover:text-accent-indigo transition-colors">
                          <ArrowRight size={16} />
                       </button>
                    </div>
                 </div>
               </GlassCard>
             </motion.div>
           ))}
        </div>
      </section>

      {/* Mission Footer */}
      <GlassCard className="p-12 text-center overflow-hidden relative" glow="gold">
         <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-gold/5 blur-3xl rounded-full" />
         <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-teal/5 blur-3xl rounded-full" />
         
         <div className="max-w-2xl mx-auto space-y-8 relative z-10">
            <div className="w-16 h-16 bg-accent-gold/10 text-accent-gold rounded-full flex items-center justify-center mx-auto">
               <Sparkles size={32} />
            </div>
            <h2 className="text-3xl font-bold text-text-primary">"Sedekah tidak akan mengurangi harta kamu"</h2>
            <p className="text-text-secondary font-medium leading-relaxed italic">
              — Sebagaimana sabda Rasulullah ﷺ, sedekah justru akan mendatangkan keberkahan dan melipatgandakan rezeki dari jalan yang tidak disangka-sangka.
            </p>
         </div>
      </GlassCard>
    </div>
  );
}
