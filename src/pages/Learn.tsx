/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import GlassCard from '../components/ui/GlassCard';
import ModuleGrid from '../components/islamic/ModuleGrid';
import { useIslamicStore } from '../lib/store';
import { 
  Brain, Sparkles, BookOpen, PenTool, Trophy, Zap, Map, ArrowRight, 
  Star, Utensils, Moon, Droplets, Book, X, RefreshCw, Volume2, 
  ChevronLeft, ChevronRight, CheckCircle2, Award
} from 'lucide-react';
import { cn } from '../lib/utils';

// Helper for offline premium sound effects using Web Audio API
const playOfflineSound = (type: 'success' | 'click' | 'triumph' | 'chime') => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    if (type === 'click') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      gain.gain.setValueAtTime(0.05, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } else if (type === 'success') {
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);
        gain.gain.setValueAtTime(0.06, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.25);
      });
    } else if (type === 'chime') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(880, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'triumph') {
      const now = ctx.currentTime;
      const freqs = [261.63, 329.63, 392.00, 523.25];
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, now + i * 0.1);
        gain.gain.setValueAtTime(0.04, now + i * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.1);
        osc.stop(now + i * 0.1 + 0.4);
      });
    }
  } catch (e) {
    console.warn("Web Audio API is blocked or unsupported.", e);
  }
};

export default function LearnPage() {
  const { addPoints } = useIslamicStore();
  const [activeMaterial, setActiveMaterial] = useState<string | null>(null);
  
  // Custom states for learning modules
  const [alIkhlasProgress, setAlIkhlasProgress] = useState<boolean[]>([false, false, false, false]);
  const [adabMakanStep, setAdabMakanStep] = useState(0);
  const [isDzikirFlipped, setIsDzikirFlipped] = useState(false);
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSoundwaveActive, setIsSoundwaveActive] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState<number | null>(null);

  // Drawing Canvas Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const adventures = [
    { id: 'adab-makan', name: 'Adab Makan', status: 'Selesai', points: 100, icon: Utensils, color: 'accent-teal' },
    { id: 'doa-tidur', name: 'Doa Tidur', status: 'Sedang Belajar', points: 150, icon: Moon, color: 'accent-indigo' },
    { id: 'wudhu-sempurna', name: 'Wudhu Sempurna', status: 'Terkunci', points: 200, icon: Droplets, color: 'accent-gold' },
  ];

  // Handler to open learning modules
  const handleStartMaterial = (id: string) => {
    playOfflineSound('click');
    setActiveMaterial(id);
    setEarnedPoints(null);
    // Reset specific states
    setAdabMakanStep(0);
    setIsDzikirFlipped(false);
    setQuizStep(0);
    setQuizScore(0);
    setSelectedAnswer(null);
  };

  // Canvas drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    ctx.beginPath();
    
    // Support both Touch & Mouse
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
    
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e) ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = ('touches' in e) ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.strokeStyle = '#0d9488'; // teal-600
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    playOfflineSound('click');
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleClaimPoints = (amount: number) => {
    addPoints(amount);
    setEarnedPoints(amount);
    playOfflineSound('triumph');
  };

  // Close learning view
  const handleClose = () => {
    playOfflineSound('click');
    setActiveMaterial(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-16">
      <header className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-accent-indigo/10 rounded-2xl text-accent-indigo shadow-lg shadow-accent-indigo/5">
            <Map size={28} />
          </div>
          <span className="label-caps px-4 py-1.5 bg-accent-indigo/10 rounded-full">Petualangan Belajar</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text-primary">Pilih Misi Serumu Hari Ini!</h1>
        <p className="text-text-secondary text-lg font-medium max-w-3xl leading-relaxed">
          Semakin banyak misi yang kamu selesaikan, semakin dekat kamu menjadi **Bintang Niyyah**. 
          Pilih salah satu tantangan di bawah ini untuk memulai!
        </p>
      </header>

      {/* Today's Special Mission */}
      <section>
        <div className="relative group cursor-pointer" onClick={() => handleStartMaterial('al-ikhlas')}>
           <GlassCard className="p-1 relative z-10" glow="gold">
              <div className="bg-gradient-to-br from-accent-gold/20 via-white to-white p-8 md:p-12 flex flex-col md:flex-row items-center gap-10">
                <div className="relative">
                  <div className="w-32 h-32 md:w-40 md:h-40 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center text-accent-gold group-hover:rotate-6 transition-transform">
                    <Book size={64} strokeWidth={1.5} />
                  </div>
                  <div className="absolute -top-4 -right-4 p-3 bg-accent-gold text-white rounded-2xl shadow-lg animate-bounce">
                    <Star fill="currentColor" size={24} />
                  </div>
                </div>
                
                <div className="flex-1 text-center md:text-left space-y-4">
                  <span className="text-xs font-bold uppercase tracking-[0.3em] text-accent-gold">Misi Utama Hari Ini</span>
                  <h2 className="text-3xl md:text-4xl font-bold text-text-primary">Menghafal Surah Al-Ikhlas</h2>
                  <p className="text-text-secondary font-medium text-lg">Hanya butuh 4 ayat saja untuk mendapatkan lencana **Ikhlas Master**!</p>
                  
                  <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                    <button className="px-8 py-4 bg-accent-gold text-white font-bold rounded-2xl shadow-xl shadow-accent-gold/20 hover:scale-105 active:scale-95 transition-all">Mulai Misi Sekarang!</button>
                    <div className="flex items-center gap-2 px-6 py-4 bg-white border-2 border-black/5 rounded-2xl text-accent-gold font-bold">
                       <Zap size={20} fill="currentColor" /> 250 Poin
                    </div>
                  </div>
                </div>
              </div>
           </GlassCard>
           <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-gold/5 rounded-full blur-3xl -z-10 group-hover:bg-accent-gold/10 transition-all" />
        </div>
      </section>

      {/* Adventure Tracks */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold px-2">Jalur Petualanganmu</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {adventures.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <GlassCard key={idx} className="p-8 flex flex-col items-center text-center gap-6 group hover:translate-y-[-8px] transition-all">
                <div className={cn(
                  "w-24 h-24 rounded-3xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110",
                  adv.status === 'Terkunci' ? 'bg-gray-100 grayscale text-text-muted' : 'bg-white text-accent-teal',
                  adv.color === 'accent-indigo' && 'text-accent-indigo',
                  adv.color === 'accent-gold' && 'text-accent-gold',
                )}>
                  <Icon size={48} strokeWidth={1.5} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold">{adv.name}</h4>
                <div className={cn(
                  "text-[10px] py-1 px-3 rounded-full font-bold uppercase tracking-widest",
                  adv.status === 'Selesai' ? 'bg-success/10 text-success' : 
                  adv.status === 'Sedang Belajar' ? 'bg-accent-indigo/10 text-accent-indigo' : 
                  'bg-gray-100 text-text-muted'
                )}>
                  {adv.status}
                </div>
              </div>
              <p className="text-sm text-text-secondary font-medium">Pahami pentingnya {adv.name.toLowerCase()} dengan visualisasi seru offline!</p>
              
              <button 
                disabled={adv.status === 'Terkunci'}
                onClick={() => handleStartMaterial(adv.id)}
                className={cn(
                  "w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all",
                  adv.status === 'Terkunci' ? 'bg-gray-100 text-text-muted' : 'bg-accent-teal text-white shadow-lg shadow-accent-teal/10 hover:shadow-accent-teal/20'
                )}
              >
                {adv.status === 'Terkunci' ? 'Masih Terkunci' : 'Mulai Belajar'}
                {adv.status !== 'Terkunci' && <ArrowRight size={18} />}
              </button>
            </GlassCard>
            );
          })}
        </div>
      </section>

      {/* Extra Interactive Activities */}
      <ModuleGrid onModuleSelect={handleStartMaterial} />

      {/* Full-Screen Interactive Learning Overlay */}
      <AnimatePresence>
        {activeMaterial && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md overflow-y-auto"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              transition={{ type: "spring", damping: 25 }}
              className="relative w-full max-w-3xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-black/5"
            >
              {/* Close Button */}
              <button 
                onClick={handleClose}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-text-secondary transition-all z-10"
              >
                <X size={20} />
              </button>

              {/* MODULE 1: SURAH AL-IKHLAS MEMORIZER */}
              {activeMaterial === 'al-ikhlas' && (
                <div className="p-8 md:p-12 space-y-8">
                  <div className="flex items-center gap-3">
                    <span className="p-3 bg-accent-gold/15 text-accent-gold rounded-2xl">
                      <BookOpen size={24} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold">Misi Menghafal Al-Ikhlas</h3>
                      <p className="text-sm text-text-secondary">Tandai ayat yang sudah kamu hafal hari ini.</p>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold uppercase text-text-secondary">
                      <span>Progres Hafalan</span>
                      <span>{alIkhlasProgress.filter(Boolean).length * 25}% Selesai</span>
                    </div>
                    <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-accent-gold transition-all duration-500" 
                        style={{ width: `${alIkhlasProgress.filter(Boolean).length * 25}%` }}
                      />
                    </div>
                  </div>

                  {/* Verses list */}
                  <div className="space-y-4">
                    {[
                      { num: 1, arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ", trans: "Katakanlah (Muhammad), \"Dialah Allah Yang Maha Esa.\"" },
                      { num: 2, arabic: "اللَّهُ الصَّمَدُ", trans: "Allah tempat meminta segala sesuatu." },
                      { num: 3, arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ", trans: "Allah tidak beranak dan tidak pula diperanakkan." },
                      { num: 4, arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ", trans: "Dan tidak ada sesuatu yang setara dengan-Nya." }
                    ].map((v, i) => (
                      <div 
                        key={v.num}
                        onClick={() => {
                          const updated = [...alIkhlasProgress];
                          updated[i] = !updated[i];
                          setAlIkhlasProgress(updated);
                          playOfflineSound(updated[i] ? 'success' : 'click');
                        }}
                        className={cn(
                          "p-5 rounded-2xl border-2 flex items-center justify-between gap-6 cursor-pointer transition-all",
                          alIkhlasProgress[i] 
                            ? "bg-accent-gold/10 border-accent-gold/40 shadow-sm" 
                            : "bg-white border-black/5 hover:border-accent-gold/20"
                        )}
                      >
                        <div className="flex items-center gap-4">
                          <span className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors",
                            alIkhlasProgress[i] ? "bg-accent-gold text-white" : "bg-slate-100 text-text-muted"
                          )}>
                            {v.num}
                          </span>
                          <div>
                            <p className="text-xl font-bold tracking-wide text-right mb-1 text-slate-800" dir="rtl">{v.arabic}</p>
                            <p className="text-xs text-text-secondary leading-relaxed font-semibold">{v.trans}</p>
                          </div>
                        </div>
                        <input 
                          type="checkbox" 
                          checked={alIkhlasProgress[i]} 
                          readOnly 
                          className="w-5 h-5 rounded accent-accent-gold cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Footer Reward */}
                  <div className="pt-6 border-t border-black/5 flex items-center justify-between">
                    {earnedPoints ? (
                      <div className="flex items-center gap-2 text-success font-bold text-lg animate-bounce">
                        <Award size={24} /> Misi Berhasil! +250 Poin Ditambahkan!
                      </div>
                    ) : (
                      <div className="text-sm font-semibold text-text-secondary">
                        Tandai semua ayat untuk mengklaim poin!
                      </div>
                    )}
                    
                    <button 
                      disabled={alIkhlasProgress.filter(Boolean).length < 4 || earnedPoints !== null}
                      onClick={() => handleClaimPoints(250)}
                      className={cn(
                        "px-8 py-4 rounded-2xl font-bold shadow-xl transition-all",
                        alIkhlasProgress.filter(Boolean).length < 4 || earnedPoints !== null
                          ? "bg-slate-100 text-text-muted cursor-not-allowed"
                          : "bg-accent-gold text-white hover:scale-105"
                      )}
                    >
                      Klaim 250 Poin
                    </button>
                  </div>
                </div>
              )}

              {/* MODULE 2: ADAB MAKAN */}
              {activeMaterial === 'adab-makan' && (
                <div className="p-8 md:p-12 space-y-8">
                  <div className="flex items-center gap-3">
                    <span className="p-3 bg-accent-teal/15 text-accent-teal rounded-2xl">
                      <Utensils size={24} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold">Belajar Adab Makan</h3>
                      <p className="text-sm text-text-secondary">Langkah-langkah yang diajarkan Rasulullah SAW.</p>
                    </div>
                  </div>

                  {/* Swipeable slides */}
                  <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 min-h-[250px] flex flex-col justify-between relative overflow-hidden">
                    <div className="space-y-4">
                      <span className="text-[10px] font-black uppercase tracking-widest text-accent-teal">
                        Langkah {adabMakanStep + 1} dari 4
                      </span>
                      
                      <div className="space-y-2">
                        <h4 className="text-2xl font-bold text-slate-800">
                          {[
                            "1. Cuci Tangan Dahulu",
                            "2. Membaca Bismillah",
                            "3. Gunakan Tangan Kanan",
                            "4. Doa Alhamdulillah"
                          ][adabMakanStep]}
                        </h4>
                        <p className="text-text-secondary leading-relaxed font-semibold">
                          {[
                            "Sebelum menyentuh makanan, pastikan kedua tanganmu bersih terhindar dari kuman.",
                            "Membaca 'Bismillah' sebelum makan agar berkah makanan kita bertambah dan terhindar dari setan.",
                            "Makanlah dengan tangan kanan secara sopan dan ambillah makanan yang paling dekat terlebih dahulu.",
                            "Sesudah makan, ucapkan 'Alhamdulillahilladzi ath'amana wasaqana waja'alana minal muslimin' sebagai wujud syukur."
                          ][adabMakanStep]}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-8">
                      <button 
                        disabled={adabMakanStep === 0}
                        onClick={() => {
                          playOfflineSound('click');
                          setAdabMakanStep(p => p - 1);
                        }}
                        className="p-3 rounded-2xl bg-white border border-black/5 text-text-secondary disabled:opacity-40"
                      >
                        <ChevronLeft size={20} />
                      </button>

                      <div className="flex gap-2">
                        {[0, 1, 2, 3].map(i => (
                          <div 
                            key={i} 
                            className={cn(
                              "w-2.5 h-2.5 rounded-full transition-all",
                              i === adabMakanStep ? "w-6 bg-accent-teal" : "bg-slate-200"
                            )}
                          />
                        ))}
                      </div>

                      {adabMakanStep === 3 ? (
                        earnedPoints ? (
                          <div className="text-success font-bold text-xs">Misi Selesai!</div>
                        ) : (
                          <button 
                            onClick={() => handleClaimPoints(100)}
                            className="px-6 py-3 bg-accent-teal text-white font-bold rounded-2xl"
                          >
                            Klaim +100 Poin
                          </button>
                        )
                      ) : (
                        <button 
                          onClick={() => {
                            playOfflineSound('click');
                            setAdabMakanStep(p => p + 1);
                          }}
                          className="p-3 rounded-2xl bg-accent-teal text-white"
                        >
                          <ChevronRight size={20} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* MODULE 3: DOA TIDUR */}
              {activeMaterial === 'doa-tidur' && (
                <div className="p-8 md:p-12 space-y-8">
                  <div className="flex items-center gap-3">
                    <span className="p-3 bg-accent-indigo/15 text-accent-indigo rounded-2xl">
                      <Moon size={24} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold">Doa Sebelum Tidur</h3>
                      <p className="text-sm text-text-secondary">Simulasi hafalan dan lantunan suara doa tidur.</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-center justify-center p-8 bg-slate-50 border border-slate-100 rounded-3xl text-center space-y-6">
                    <p className="text-3xl font-bold text-slate-800 tracking-wider" dir="rtl">بِاسْمِكَ اللَّهُمَّ أَحْيَا وَأَمُوتُ</p>
                    <p className="text-sm font-bold text-accent-indigo">"Bismika Allahumma ahya wa amut"</p>
                    <p className="text-xs text-text-secondary max-w-md font-semibold leading-relaxed">
                      Artinya: "Dengan nama-Mu ya Allah aku hidup dan aku mati."
                    </p>

                    {/* Audio Synth Visualizer */}
                    <div className="w-full max-w-xs space-y-3">
                      <button 
                        onClick={() => {
                          setIsSoundwaveActive(true);
                          playOfflineSound('chime');
                          setTimeout(() => setIsSoundwaveActive(false), 2000);
                        }}
                        className="flex items-center justify-center gap-2 mx-auto px-6 py-3 bg-accent-indigo text-white font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-accent-indigo/10"
                      >
                        <Volume2 size={18} />
                        Dengarkan Suara
                      </button>

                      {/* Soundwave animation */}
                      <div className="h-6 flex justify-center items-center gap-1">
                        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
                          <div 
                            key={i}
                            className={cn(
                              "w-1 bg-accent-indigo rounded-full transition-all duration-300",
                              isSoundwaveActive ? "h-6 animate-pulse" : "h-1"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-black/5 flex items-center justify-between">
                    <span className="text-xs text-text-secondary">Pelajari doanya dan amalkan sebelum memejamkan mata!</span>
                    {earnedPoints ? (
                      <span className="text-success font-bold">+150 Poin Berhasil Diklaim!</span>
                    ) : (
                      <button 
                        onClick={() => handleClaimPoints(150)}
                        className="px-6 py-3 bg-accent-teal text-white font-bold rounded-2xl"
                      >
                        Klaim +150 Poin
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* MODULE 4: SMART FLASHCARD SRS */}
              {activeMaterial === 'flashcard-srs' && (
                <div className="p-8 md:p-12 space-y-8">
                  <div className="flex items-center gap-3">
                    <span className="p-3 bg-accent-teal/15 text-accent-teal rounded-2xl">
                      <Brain size={24} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold">Flashcard SRS</h3>
                      <p className="text-sm text-text-secondary">Uji hafalan Dzikir Pagi/Petang offline secara berkala.</p>
                    </div>
                  </div>

                  {/* 3D Flip Card */}
                  <div 
                    onClick={() => {
                      playOfflineSound('click');
                      setIsDzikirFlipped(!isDzikirFlipped);
                    }}
                    className="w-full h-64 cursor-pointer perspective-1000 mx-auto"
                  >
                    <div className={cn(
                      "w-full h-full relative transition-transform duration-700 transform-style-3d shadow-xl rounded-3xl",
                      isDzikirFlipped && "rotate-y-180"
                    )}>
                      {/* Front Card */}
                      <div className="absolute inset-0 bg-gradient-to-br from-teal-50 to-white border border-teal-100 rounded-3xl flex flex-col justify-between p-8 backface-hidden">
                        <span className="text-[10px] font-black uppercase text-accent-teal tracking-widest">Pertanyaan (Tebak Arti)</span>
                        <div className="text-center space-y-3">
                          <p className="text-2xl font-bold text-slate-800 leading-normal" dir="rtl">سُبْحَانَ اللَّهِ وَبِحَمْدِهِ</p>
                          <p className="text-xs text-text-muted font-semibold">"Subhanallahi wa bihamdih"</p>
                        </div>
                        <span className="text-[10px] font-bold text-center text-text-muted">Klik untuk membalik kartu 👆</span>
                      </div>

                      {/* Back Card */}
                      <div className="absolute inset-0 bg-accent-teal text-white rounded-3xl flex flex-col justify-between p-8 backface-hidden rotate-y-180">
                        <span className="text-[10px] font-black uppercase tracking-widest opacity-80">Terjemahan & Keutamaan</span>
                        <div className="text-center space-y-2">
                          <p className="text-sm font-bold">"Maha Suci Allah dengan segala puji bagi-Nya."</p>
                          <p className="text-[10px] opacity-90 max-w-sm mx-auto leading-relaxed">
                            Barangsiapa mengucapkannya 100 kali sehari, dosa-dosanya akan dihapuskan walaupun sebanyak buih di lautan. (HR. Bukhari)
                          </p>
                        </div>
                        <span className="text-[10px] font-bold text-center opacity-85">Klik untuk membalik kembali</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-black/5 flex items-center justify-between">
                    <span className="text-xs text-text-secondary">Apakah kamu berhasil menebak artinya dengan benar?</span>
                    {earnedPoints ? (
                      <span className="text-success font-bold">+20 Poin Diperoleh!</span>
                    ) : (
                      <div className="flex gap-3">
                        <button 
                          onClick={() => handleClaimPoints(20)}
                          className="px-6 py-3 bg-accent-teal text-white font-bold rounded-2xl"
                        >
                          Ingat (+20)
                        </button>
                        <button 
                          onClick={() => playOfflineSound('click')}
                          className="px-6 py-3 bg-slate-100 text-text-secondary font-bold rounded-2xl"
                        >
                          Lupa
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* MODULE 5: DRAWING/WRITING CANVAS */}
              {activeMaterial === 'writing-canvas' && (
                <div className="p-8 md:p-12 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="p-3 bg-accent-indigo/15 text-accent-indigo rounded-2xl">
                      <PenTool size={24} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold">Latihan Menulis Ayat</h3>
                      <p className="text-sm text-text-secondary">Belajar menulis kaligrafi bismillah luring.</p>
                    </div>
                  </div>

                  {/* Draw Canvas Grid */}
                  <div className="relative w-full aspect-[2/1] bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl overflow-hidden cursor-crosshair">
                    
                    {/* Tracing template background */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] select-none text-slate-800">
                      <span className="text-5xl md:text-7xl font-bold italic font-serif">بِسْمِ اللَّهِ</span>
                    </div>

                    <canvas 
                      ref={canvasRef}
                      width={650}
                      height={325}
                      onMouseDown={startDrawing}
                      onMouseMove={draw}
                      onMouseUp={stopDrawing}
                      onMouseLeave={stopDrawing}
                      onTouchStart={startDrawing}
                      onTouchMove={draw}
                      onTouchEnd={stopDrawing}
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>

                  <div className="flex justify-between items-center">
                    <button 
                      onClick={clearCanvas}
                      className="flex items-center gap-2 px-5 py-3 bg-slate-100 hover:bg-slate-200 font-bold rounded-2xl text-text-secondary transition-all"
                    >
                      <RefreshCw size={16} /> Bersihkan Canvas
                    </button>

                    {earnedPoints ? (
                      <span className="text-success font-bold">+15 Poin Diperoleh!</span>
                    ) : (
                      <button 
                        onClick={() => handleClaimPoints(15)}
                        className="px-6 py-3 bg-accent-indigo text-white font-bold rounded-2xl"
                      >
                        Kirim Tulisan (+15)
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* MODULE 6: KUIS FIQIH HARIAN */}
              {activeMaterial === 'fiqh-quiz' && (
                <div className="p-8 md:p-12 space-y-8">
                  <div className="flex items-center gap-3">
                    <span className="p-3 bg-accent-gold/15 text-accent-gold rounded-2xl">
                      <Trophy size={24} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold">Kuis Fiqih Harian</h3>
                      <p className="text-sm text-text-secondary">Uji pemahaman dasar fiqihmu secara luring.</p>
                    </div>
                  </div>

                  {/* Quiz body */}
                  {quizStep < 3 ? (
                    <div className="space-y-6">
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-accent-gold transition-all duration-300"
                          style={{ width: `${((quizStep + 1) / 3) * 100}%` }}
                        />
                      </div>

                      <div className="space-y-4">
                        <span className="text-xs font-bold text-accent-gold uppercase tracking-widest">Pertanyaan {quizStep + 1} dari 3</span>
                        <h4 className="text-xl font-bold text-slate-800">
                          {[
                            "Berapakah jumlah rukun Wudhu yang wajib?",
                            "Manakah hal di bawah ini yang membatalkan Wudhu?",
                            "Apa hukum melaksanakan Sholat Fardhu berjamaah bagi laki-laki?"
                          ][quizStep]}
                        </h4>

                        <div className="grid grid-cols-1 gap-3">
                          {[
                            ["4 Rukun", "6 Rukun", "8 Rukun"],
                            ["Makan makanan matang", "Tidur nyenyak/hilang akal", "Berbicara pelan"],
                            ["Fardhu Kifayah / Sunnah Muakkad", "Haram", "Makruh"]
                          ][quizStep].map((ans, idx) => (
                            <button
                              key={idx}
                              onClick={() => {
                                if (selectedAnswer !== null) return;
                                setSelectedAnswer(idx);
                                const correctIdx = [1, 1, 0][quizStep];
                                const isCorrect = idx === correctIdx;
                                playOfflineSound(isCorrect ? 'success' : 'click');
                                if (isCorrect) setQuizScore(s => s + 1);
                              }}
                              className={cn(
                                "p-4 rounded-2xl border text-left font-bold transition-all",
                                selectedAnswer === null 
                                  ? "bg-white border-black/5 hover:border-accent-gold/30"
                                  : idx === [1, 1, 0][quizStep]
                                  ? "bg-success/10 border-success text-success"
                                  : selectedAnswer === idx
                                  ? "bg-danger/10 border-danger text-danger"
                                  : "bg-slate-50 border-transparent opacity-60"
                              )}
                            >
                              {ans}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-end pt-4 border-t border-black/5">
                        <button
                          disabled={selectedAnswer === null}
                          onClick={() => {
                            playOfflineSound('click');
                            setQuizStep(s => s + 1);
                            setSelectedAnswer(null);
                          }}
                          className={cn(
                            "px-6 py-3 rounded-2xl font-bold text-white",
                            selectedAnswer === null ? "bg-slate-200 text-text-muted cursor-not-allowed" : "bg-accent-gold"
                          )}
                        >
                          Lanjut
                        </button>
                      </div>
                    </div>
                  ) : (
                    // Quiz End Screen
                    <div className="flex flex-col items-center justify-center text-center p-8 space-y-6">
                      <div className="p-5 bg-accent-gold/15 text-accent-gold rounded-full animate-bounce">
                        <Award size={48} />
                      </div>
                      <h4 className="text-2xl font-bold">Kuis Selesai!</h4>
                      <p className="text-text-secondary leading-relaxed font-semibold">
                        Kamu menjawab **{quizScore} dari 3** pertanyaan dengan benar!
                      </p>
                      
                      {earnedPoints ? (
                        <div className="text-success font-bold text-lg animate-pulse">
                          +{quizScore * 10} Poin Berhasil Diklaim!
                        </div>
                      ) : (
                        <button 
                          onClick={() => handleClaimPoints(quizScore * 10)}
                          className="px-8 py-4 bg-accent-gold text-white font-bold rounded-2xl shadow-xl shadow-accent-gold/20"
                        >
                          Klaim {quizScore * 10} Poin
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
