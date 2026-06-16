/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Heart, Share2, Book, Star, CheckCircle, Copy, Check } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { cn } from '../lib/utils';
import { DOA_MASSIVE_DATA, CATEGORIES_DOA, getIconByDoaName } from '../lib/doaDzikirData';

export default function DoaPage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  
  // Offline persistence for favorites and memorized states
  const [favorites, setFavorites] = useState<number[]>([]);
  const [memorized, setMemorized] = useState<number[]>([]);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Load persistence state on mount
  useEffect(() => {
    try {
      const savedFavs = localStorage.getItem('niyyah_doa_favs');
      if (savedFavs) setFavorites(JSON.parse(savedFavs));
      
      const savedMemo = localStorage.getItem('niyyah_doa_memo');
      if (savedMemo) setMemorized(JSON.parse(savedMemo));
    } catch (e) {
      console.error("Gagal memuat status Doa lokal:", e);
    }
  }, []);

  const toggleFavorite = (id: number) => {
    setFavorites(prev => {
      const updated = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id];
      localStorage.setItem('niyyah_doa_favs', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleMemorized = (id: number) => {
    setMemorized(prev => {
      const updated = prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id];
      localStorage.setItem('niyyah_doa_memo', JSON.stringify(updated));
      return updated;
    });
  };

  const copyToDoa = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const shareDoa = (title: string, arabic: string, translation: string) => {
    const text = `*${title}*\n\n${arabic}\n\nArtinya: "${translation}"\n\nDisampaikan melalui Niyyah App`;
    if (navigator.share) {
      navigator.share({
        title: title,
        text: text,
      }).catch(err => {
        console.log("Error sharing:", err);
      });
    } else {
      navigator.clipboard.writeText(text);
      alert("Teks doa berhasil disalin ke papan klip untuk dibagikan!");
    }
  };

  const filteredDoa = DOA_MASSIVE_DATA.filter(doa => {
    const matchesSearch = 
      doa.title.toLowerCase().includes(search.toLowerCase()) ||
      doa.translation.toLowerCase().includes(search.toLowerCase()) ||
      (doa.latin && doa.latin.toLowerCase().includes(search.toLowerCase()));
    
    // Normalize Category search
    const matchesCategory = selectedCategory === 'Semua' || doa.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-10 space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-accent-gold/10 text-accent-gold rounded-xl">
               <Book className="w-6 h-6 animate-pulse-slow" />
             </div>
             <span className="label-caps px-4 py-1.5 bg-accent-gold/10 text-accent-gold rounded-full text-xs font-black uppercase tracking-widest">
               Pustaka Doa ({favorites.length} Populer, {memorized.length} Dihafalkan)
             </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary">Kumpulan Doa Lengkap</h1>
          <p className="text-sm font-medium text-text-secondary max-w-2xl leading-relaxed">
            Senjata dan pelindung spiritual bagi setiap mukmin. Memuat doa-doa dari Al-Quran dan hadits shahih beserta pelafalan latin dan status hafalan Anda.
          </p>
        </div>

        <div className="relative group w-full md:w-96 shrink-0">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-gold transition-colors" size={20} />
          <input 
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama doa, lafal, arti..."
            className="w-full pl-14 pr-6 py-4 bg-white border-2 border-black/5 focus:border-accent-gold/30 rounded-2xl outline-none text-sm font-medium transition-all shadow-sm"
          />
        </div>
      </header>

      {/* Progress Stats Summary widget */}
      <GlassCard className="p-5 border-accent-gold/10 bg-accent-gold/[0.01] flex flex-wrap gap-6 items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-accent-gold/10 rounded-xl text-accent-gold">
            <Star size={18} />
          </div>
          <div>
            <h4 className="text-xs font-black text-text-primary uppercase tracking-wider">Hafalan Doa Anda</h4>
            <p className="text-[11px] text-text-secondary font-medium mt-0.5">
              Sudah menyelesaikan <b>{memorized.length} dari {DOA_MASSIVE_DATA.length} doa</b> dalam aplikasi ini.
            </p>
          </div>
        </div>
        <div className="w-full sm:w-64 max-w-xs bg-gray-100 h-2 rounded-full overflow-hidden border border-black/5 shrink-0">
          <div 
            className="bg-accent-gold h-full transition-all duration-500 rounded-full"
            style={{ width: `${Math.min(100, (memorized.length / DOA_MASSIVE_DATA.length) * 100)}%` }}
          />
        </div>
      </GlassCard>

      {/* Categories scrollbar list */}
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        {CATEGORIES_DOA.map(cat => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "px-5 py-3 rounded-xl text-xs font-black whitespace-nowrap transition-all border-2 uppercase tracking-wider",
              selectedCategory === cat 
                ? "bg-accent-gold text-white border-accent-gold shadow-lg shadow-accent-gold/15" 
                : "bg-gray-50 text-text-muted border-transparent hover:bg-white hover:border-accent-gold/20"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Doa Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredDoa.map((doa, idx) => {
            const IconComponent = getIconByDoaName(doa.iconName);
            const isFav = favorites.includes(doa.id);
            const isMemo = memorized.includes(doa.id);
            const isCopied = copiedId === doa.id;

            return (
              <motion.div
                key={doa.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
              >
                <GlassCard className={cn(
                  "p-6 sm:p-8 h-full flex flex-col justify-between group hover:-translate-y-1 transition-all border-2",
                  isMemo ? "border-emerald-500/15" : "border-transparent"
                )} glow="gold">
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-3 bg-gray-50 rounded-xl text-accent-gold group-hover:bg-accent-gold/10 transition-colors">
                          <IconComponent size={18} />
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[9px] font-black uppercase tracking-widest text-text-muted">
                            {doa.category}
                          </span>
                          {doa.source && (
                            <span className="text-[8px] text-text-muted italic font-medium">
                              {doa.source}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1.5">
                        {isMemo && (
                          <span className="mr-1.5 px-2 py-0.5 text-[8px] font-black uppercase tracking-widest bg-emerald-50 text-emerald-600 border border-emerald-500/10 rounded flex items-center gap-1">
                            ✓ Dihafalkan
                          </span>
                        )}
                        <button 
                          onClick={() => toggleFavorite(doa.id)}
                          className={cn(
                            "p-2 rounded-lg transition-all border border-transparent",
                            isFav ? "text-accent-gold bg-accent-gold/5 border-accent-gold/10" : "text-text-muted hover:bg-gray-50"
                          )}
                          title="Tambahkan ke Favorit"
                        >
                          <Heart size={16} fill={isFav ? "currentColor" : "none"} />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-5">
                      <h3 className="text-lg font-bold text-text-primary tracking-tight leading-snug">
                        {doa.title}
                      </h3>
                      
                      {/* Arabic recitation */}
                      <p dir="rtl" className="font-amiri text-2xl sm:text-3xl leading-[2] text-text-primary text-right font-medium antialiased pt-2">
                        {doa.arabic}
                      </p>
                      
                      {/* Transliteration */}
                      {doa.latin && (
                        <p className="text-xs font-semibold text-accent-gold italic leading-relaxed pl-1">
                          {doa.latin}
                        </p>
                      )}
                      
                      {/* Indonesian translation */}
                      <p className="text-xs sm:text-sm font-medium text-text-secondary leading-relaxed border-l-2 border-accent-gold/20 pl-4 py-0.5">
                        {doa.translation}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 mt-8 pt-6 border-t border-black/5">
                     <div className="flex items-center gap-3">
                       <button 
                         onClick={() => shareDoa(doa.title, doa.arabic, doa.translation)}
                         className="flex items-center gap-1.5 text-[9px] font-black text-text-muted uppercase tracking-widest hover:text-accent-gold transition-colors"
                       >
                         <Share2 size={12} /> Bagikan
                       </button>
                       <button 
                         onClick={() => copyToDoa(doa.id, `${doa.title}\n\n${doa.arabic}\n\nArtinya:\n${doa.translation}`)}
                         className="flex items-center gap-1.5 text-[9px] font-black text-text-muted uppercase tracking-widest hover:text-accent-gold transition-colors"
                       >
                         {isCopied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                         {isCopied ? "Tersalin" : "Salin"}
                       </button>
                     </div>

                     <button 
                       onClick={() => toggleMemorized(doa.id)}
                       className={cn(
                         "flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg border transition-all",
                         isMemo 
                           ? "bg-emerald-50 text-emerald-600 border-emerald-500/10" 
                           : "bg-white text-text-muted hover:bg-gray-50 border-black/5"
                       )}
                     >
                       {isMemo ? <CheckCircle size={12} /> : <Star size={12} />}
                       {isMemo ? "Sudah Hafal" : "Tandai Hafal"}
                     </button>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredDoa.length === 0 && (
        <div className="py-20 text-center space-y-4">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-text-muted">
            <Search size={32} />
          </div>
          <p className="text-text-secondary font-medium">Doa yang Anda cari tidak ditemukan.</p>
        </div>
      )}
    </div>
  );
}
