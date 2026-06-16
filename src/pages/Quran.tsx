import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import GlassCard from '../components/ui/GlassCard';
import {
  Book, Search, Play, Pause, ArrowLeft, Heart,
  Volume2, VolumeX, Star, Sparkles
} from 'lucide-react';
import { cn } from '../lib/utils';
import { SURAHS_DATA, Surah } from '../lib/quranData';
import quranFull from '../data/quran-full.json';

interface Verse {
  nomorAyat: number;
  teksArab: string;
  teksLatin: string;
  teksIndonesia: string;
}

interface QuranSurah {
  nomor: number;
  nama: string;
  namaLatin: string;
  jumlahAyat: number;
  tempatTurun: string;
  arti: string;
  deskripsi: string;
  ayat: Verse[];
}

export default function QuranPage() {
  const [activeTab, setActiveTab] = useState<'surah' | 'juz' | 'bookmark'>('surah');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJuz, setSelectedJuz] = useState<number | null>(null);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [verses, setVerses] = useState<Verse[]>([]);

  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [bookmarks, setBookmarks] = useState<number[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('niyyah_quran_bookmarks');
    if (saved) {
      try { setBookmarks(JSON.parse(saved)); } catch (e) { console.error(e); }
    }
  }, []);

  const toggleBookmark = (id: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const updated = bookmarks.includes(id) ? bookmarks.filter(b => b !== id) : [...bookmarks, id];
    setBookmarks(updated);
    localStorage.setItem('niyyah_quran_bookmarks', JSON.stringify(updated));
  };

  const handleSelectSurah = (surah: Surah) => {
    setSelectedSurah(surah);
    const localData = (quranFull as QuranSurah[]).find(s => s.nomor === surah.id);
    if (localData) {
      setVerses(localData.ayat);
    } else {
      setVerses([]);
    }
    setAudioUrl(null);
    setIsPlaying(false);
  };

  const handleBack = () => {
    setSelectedSurah(null);
    setVerses([]);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const handleToggleAudio = () => {
    if (!audioUrl) return;
    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrl);
      audioRef.current.onended = () => setIsPlaying(false);
    } else if (audioRef.current.src !== audioUrl) {
      audioRef.current.src = audioUrl;
    }
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => alert("Gagal memutar audio."));
    }
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  const filteredSurahs = SURAHS_DATA.filter(s => {
    const matchesSearch =
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.id.toString() === searchQuery.trim();
    if (activeTab === 'bookmark') return matchesSearch && bookmarks.includes(s.id);
    if (activeTab === 'juz' && selectedJuz !== null) return matchesSearch && s.juz === selectedJuz;
    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 sm:py-10 space-y-8">
      <AnimatePresence mode="wait">
        {!selectedSurah ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6 sm:space-y-10"
          >
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <span className="label-caps px-3.5 py-1.5 bg-accent-gold/10 text-accent-gold rounded-full text-[9px] font-black uppercase tracking-widest leading-none">
                  Lantunan Kalamullah
                </span>
                <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-text-primary">Eksplor Al-Quran 30 Juz</h1>
                <p className="text-xs sm:text-sm text-text-secondary font-medium max-w-2xl leading-relaxed">
                  Akses 114 Surah lengkap. Semua ayat tersimpan langsung di aplikasi, tanpa perlu internet.
                </p>
              </div>
            </header>

            <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/40 p-4 rounded-[2.2rem] border border-black/[0.03] shadow-premium">
              <div className="flex bg-gray-100/60 p-1.5 rounded-[1.7rem] w-full sm:w-auto items-center">
                <button
                  onClick={() => { setActiveTab('surah'); setSelectedJuz(null); }}
                  className={cn(
                    "flex-1 sm:flex-none px-4 py-2 rounded-[1.4rem] text-[10px] font-black uppercase tracking-widest transition-all",
                    activeTab === 'surah' ? "bg-white text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"
                  )}
                >
                  Semua Surah
                </button>
                <button
                  onClick={() => { setActiveTab('juz'); setSelectedJuz(1); }}
                  className={cn(
                    "flex-1 sm:flex-none px-4 py-2 rounded-[1.4rem] text-[10px] font-black uppercase tracking-widest transition-all",
                    activeTab === 'juz' ? "bg-white text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"
                  )}
                >
                  Per Juz
                </button>
                <button
                  onClick={() => setActiveTab('bookmark')}
                  className={cn(
                    "flex-1 sm:flex-none px-4 py-2 rounded-[1.4rem] text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-1.5",
                    activeTab === 'bookmark' ? "bg-white text-text-primary shadow-sm" : "text-text-muted hover:text-text-primary"
                  )}
                >
                  <Star size={12} className={activeTab === 'bookmark' ? "text-accent-gold fill-accent-gold" : "text-text-muted"} />
                  <span>Favorit</span>
                </button>
              </div>

              <div className="relative w-full sm:max-w-xs">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari nama, arti, nomor..."
                  className="w-full pl-11 pr-4 py-2.5 bg-white border border-black/5 rounded-[1.5rem] focus:outline-none focus:border-accent-teal/30 font-bold text-xs shadow-sm transition-all text-text-primary"
                />
              </div>
            </div>

            {activeTab === 'juz' && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-wrap gap-1.5 bg-black/[0.01] p-3 rounded-3xl border border-black/[0.01]"
              >
                {Array.from({ length: 30 }, (_, i) => i + 1).map((j) => (
                  <button
                    key={j}
                    onClick={() => setSelectedJuz(j)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-[10px] font-black transition-all border",
                      selectedJuz === j
                        ? "bg-accent-indigo text-white border-accent-indigo shadow-lg shadow-accent-indigo/15"
                        : "bg-white text-text-muted border-black/5 hover:border-accent-indigo/20"
                    )}
                  >
                    Juz {j}
                  </button>
                ))}
              </motion.div>
            )}

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {filteredSurahs.map((surah) => {
                const isBookmarked = bookmarks.includes(surah.id);
                return (
                  <GlassCard
                    key={surah.id}
                    className="p-5 sm:p-6 cursor-pointer hover:border-accent-teal/30 hover:shadow-xl hover:shadow-accent-teal/5 group transition-all"
                    onClick={() => handleSelectSurah(surah)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 bg-gray-50 flex items-center justify-center rounded-2xl text-[11px] font-black group-hover:bg-accent-teal text-text-muted group-hover:text-white transition-all shadow-inner">
                        {surah.id}
                      </div>
                      <div className="flex gap-2 items-center">
                        <button
                          onClick={(e) => toggleBookmark(surah.id, e)}
                          className="p-2 hover:bg-black/5 rounded-xl transition-all"
                        >
                          <Star
                            size={16}
                            className={cn(
                              "transition-all",
                              isBookmarked ? "text-accent-gold fill-accent-gold scale-110" : "text-text-muted hover:text-accent-gold"
                            )}
                          />
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between items-end gap-3">
                      <div className="min-w-0">
                        <h4 className="text-lg font-black tracking-tight text-text-primary truncate">{surah.name}</h4>
                        <p className="text-[11px] text-text-secondary font-medium truncate">{surah.meaning}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-amiri text-2xl text-accent-teal leading-none mb-1">{surah.arabic}</p>
                        <p className="text-[8px] uppercase font-black tracking-widest text-text-muted">
                          {surah.ayahs} Ayat · Juz {surah.juz}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                );
              })}
              {filteredSurahs.length === 0 && (
                <div className="col-span-full py-16 text-center">
                  <Book size={48} className="text-text-muted/40 mx-auto mb-4" />
                  <p className="text-sm font-bold text-text-muted">Tidak ada surah ditemukan.</p>
                  <p className="text-xs text-text-muted/60 mt-1">Coba sesuaikan kata pencarian atau bersihkan filter.</p>
                </div>
              )}
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="reader"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6 sm:space-y-8 max-w-4xl mx-auto"
          >
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-text-muted hover:text-accent-teal transition-all group"
            >
              <div className="p-2 sm:p-2.5 bg-white border border-black/5 rounded-xl group-hover:bg-accent-teal group-hover:text-white transition-all shadow-premium">
                <ArrowLeft size={16} />
              </div>
              Kembali ke Daftar Surah
            </button>

            <header className="p-6 sm:p-10 bg-white border-2 border-accent-teal/10 rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl shadow-accent-teal/5 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 p-4 opacity-5 text-accent-teal">
                <Book size={180} />
              </div>
              <div className="text-center md:text-left space-y-3 sm:space-y-4">
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="px-3.5 py-1.5 bg-accent-teal/10 text-accent-teal rounded-full text-[9px] font-black uppercase tracking-widest leading-none">
                    Surah ke-{selectedSurah.id}
                  </span>
                  <span className="px-3.5 py-1.5 bg-accent-indigo/10 text-accent-indigo rounded-full text-[9px] font-black uppercase tracking-widest leading-none">
                    Juz {selectedSurah.juz}
                  </span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-black text-text-primary leading-tight">{selectedSurah.name}</h1>
                <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-1">
                  <span className="px-3.5 py-1.5 bg-gray-50 border border-black/[0.05] text-text-muted rounded-xl text-[9px] font-black uppercase tracking-widest leading-none">{selectedSurah.meaning}</span>
                  <span className="px-3.5 py-1.5 bg-gray-50 border border-black/[0.05] text-text-muted rounded-xl text-[9px] font-black uppercase tracking-widest leading-none">{selectedSurah.ayahs} Ayat</span>
                  <span className="px-3.5 py-1.5 bg-gray-50 border border-black/[0.05] text-text-muted rounded-xl text-[9px] font-black uppercase tracking-widest leading-none">{selectedSurah.type}</span>
                </div>
              </div>

              <div className="flex gap-3 w-full md:w-auto justify-center md:justify-end">
                <button
                  onClick={() => toggleBookmark(selectedSurah.id)}
                  className={cn(
                    "flex flex-col items-center justify-center gap-1 sm:gap-2 px-5 py-3 border rounded-2xl text-[9px] font-black uppercase tracking-widest min-w-[90px] transition-all",
                    bookmarks.includes(selectedSurah.id)
                      ? "bg-accent-gold/10 text-accent-gold border-accent-gold/20"
                      : "bg-white border-black/5 text-text-primary hover:bg-gray-50"
                  )}
                >
                  <Star size={18} className={bookmarks.includes(selectedSurah.id) ? "fill-accent-gold" : ""} />
                  <span>{bookmarks.includes(selectedSurah.id) ? "Favorit" : "Simpan"}</span>
                </button>
              </div>
            </header>

            <div className="space-y-4 sm:space-y-6">
              {verses.map((verse) => (
                <GlassCard key={verse.nomorAyat} className="p-5 sm:p-8 space-y-5 hover:rotate-0">
                  <div className="flex justify-between items-start">
                    <span className="w-8 h-8 sm:w-9 sm:h-9 bg-accent-teal/10 text-accent-teal flex items-center justify-center rounded-xl font-black text-xs">
                      {verse.nomorAyat}
                    </span>
                  </div>
                  <div className="text-right">
                    <p dir="rtl" lang="ar" className="font-amiri text-2xl xs:text-3xl sm:text-4xl md:text-5xl leading-[1.8] text-text-primary tracking-wide">
                      {verse.teksArab}
                    </p>
                  </div>
                  {verse.teksLatin && (
                    <p className="text-[10px] sm:text-xs text-accent-indigo font-bold tracking-wide italic">
                      {verse.teksLatin}
                    </p>
                  )}
                  <div className="pt-4 border-t border-black/5">
                    <p className="text-xs sm:text-sm text-text-secondary font-medium leading-relaxed">
                      "{verse.teksIndonesia}"
                    </p>
                  </div>
                </GlassCard>
              ))}
            </div>

            {verses.length > 0 && (
              <div className="py-8 text-center">
                <button
                  onClick={handleBack}
                  className="px-10 py-4 bg-accent-teal text-white text-[10px] font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-accent-teal/20 hover:scale-105 transition-all"
                >
                  Selesai Membaca Surah
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
