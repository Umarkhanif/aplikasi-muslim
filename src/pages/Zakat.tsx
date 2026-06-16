/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Coins, Info, ShieldCheck, Heart, AlertCircle, TrendingUp } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { cn } from '../lib/utils';

export default function ZakatPage() {
  const [wealth, setWealth] = useState<number>(0);
  const NISAB_GOLD_IDR = 85000000; // Example: 85g gold price in IDR
  
  const zakatAmount = wealth >= NISAB_GOLD_IDR ? wealth * 0.025 : 0;
  const isEligible = wealth >= NISAB_GOLD_IDR;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-12">
      <header className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <div className="p-2 bg-accent-teal/10 rounded-xl text-accent-teal">
            <Coins size={24} />
          </div>
          <span className="label-caps px-4 py-1.5 bg-accent-teal/10 rounded-full">Kalkulator Zakat</span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-text-primary">Sucikan Hartamu dengan Zakat</h1>
        <p className="text-text-secondary font-medium max-w-lg mx-auto">
          Zakat adalah kewajiban yang mendatangkan berkah. Hitung kewajibanmu dengan transparan.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Input Side */}
        <section className="space-y-6">
          <GlassCard className="p-8 space-y-6">
            <div className="space-y-4">
              <label className="text-xs font-bold uppercase tracking-widest text-text-muted flex items-center gap-2">
                <TrendingUp size={14} /> Total Kekayaan Berjalan (1 Tahun)
              </label>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-bold text-text-muted group-focus-within:text-accent-teal transition-colors">Rp</span>
                <input 
                  type="number"
                  value={wealth || ''}
                  onChange={(e) => setWealth(Number(e.target.value))}
                  placeholder="0"
                  className="w-full pl-12 pr-6 py-4 bg-gray-50 border-2 border-transparent focus:border-accent-teal/30 focus:bg-white rounded-2xl outline-none text-xl font-bold transition-all shadow-inner"
                />
              </div>
              <p className="text-[10px] text-text-muted italic leading-relaxed">
                *Masukkan total uang simpanan, emas, atau investasi yang sudah tersimpan selama satu tahun hijriah (Haul).
              </p>
            </div>

            <div className="p-4 bg-accent-indigo/5 rounded-2xl border border-accent-indigo/10 flex gap-4">
              <Info className="text-accent-indigo shrink-0" size={20} />
              <div className="space-y-1">
                <p className="text-xs font-bold text-accent-indigo uppercase tracking-widest">Info Nishab</p>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Batas minimal (Nishab) zakat mal adalah setara 85 gram emas. Saat ini diperkirakan sekitar <b>Rp {NISAB_GOLD_IDR.toLocaleString('id-ID')}</b>.
                </p>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-6 flex items-center gap-4 text-text-muted">
            <AlertCircle size={20} />
            <p className="text-[10px] font-medium leading-relaxed">
              Hasil perhitungan ini bersifat ilustratif. Untuk ketelitian lebih lanjut, konsultasikan dengan lembaga zakat resmi atau Ustadz pilihanmu.
            </p>
          </GlassCard>
        </section>

        {/* Result Side */}
        <section className="space-y-6">
          <GlassCard 
            className={cn(
              "p-8 text-center space-y-8 transition-all duration-500",
              isEligible ? "bg-accent-teal/5 border-accent-teal/20" : "opacity-80"
            )}
            glow={isEligible ? "teal" : undefined}
          >
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-text-muted">Kewajiban Zakat</span>
              <h3 className={cn(
                "text-4xl md:text-5xl font-black tracking-tighter transition-colors",
                isEligible ? "text-accent-teal" : "text-text-primary"
              )}>
                Rp {zakatAmount.toLocaleString('id-ID')}
              </h3>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className={cn(
                "w-16 h-16 rounded-3xl flex items-center justify-center transition-all",
                isEligible ? "bg-accent-teal text-white shadow-xl shadow-accent-teal/20 scale-110" : "bg-gray-100 text-text-muted"
              )}>
                {isEligible ? <ShieldCheck size={32} /> : <Calculator size={32} />}
              </div>
              <p className="text-sm font-bold text-text-secondary italic">
                {isEligible 
                  ? "Alhamdulillah, kekayaanmu mencapai Nishab. Yuk, tunaikan zakat!" 
                  : wealth > 0 
                  ? "Kekayaanmu belum mencapai Nishab (batas minimal zakat)." 
                  : "Silakan masukkan angka untuk menghitung."
                }
              </p>
            </div>

            {isEligible && (
              <motion.button 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full py-4 bg-accent-teal text-white font-bold rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all"
              >
                Bayar Lewat Lembaga Resmi
              </motion.button>
            )}
          </GlassCard>

          <GlassCard className="p-8 space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted border-b border-black/5 pb-4">
              Manfaat Berzakat
            </h3>
            <div className="space-y-4">
              {[
                { icon: ShieldCheck, title: "Membersihkan Harta", desc: "Menghapus bagian yang bukan milik kita." },
                { icon: Heart, title: "Ketenangan Jiwa", desc: "Membiasakan diri dengan kedermawanan." },
                { icon: TrendingUp, title: "Berkahnya Rejeki", desc: "Allah menjanjikan keberlipatgandaan rezeki." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <div className="p-2 bg-gray-50 rounded-lg text-text-muted">
                    <item.icon size={16} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-text-primary">{item.title}</h4>
                    <p className="text-[10px] text-text-secondary leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </section>
      </div>
    </div>
  );
}
