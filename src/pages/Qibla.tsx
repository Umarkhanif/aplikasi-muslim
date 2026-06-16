/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { motion } from 'motion/react';
import { Compass, MapPin, Navigation, Info, Smartphone, RefreshCw } from 'lucide-react';
import GlassCard from '../components/ui/GlassCard';
import { useState, useEffect } from 'react';

import SectionHeader from '../components/ui/SectionHeader';

export default function QiblaPage() {
  const [rotation, setRotation] = useState(0);
  const [isCalibrating, setIsCalibrating] = useState(false);

  // Simulate rotation for demo
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + (Math.random() * 2 - 1)) % 360);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleCalibrate = () => {
    setIsCalibrating(true);
    setTimeout(() => setIsCalibrating(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-12 flex flex-col items-center">
      <div className="w-full">
        <SectionHeader 
          title="Penunjuk Kiblat" 
          subtitle="Gunakan sensor kompas perangkatmu untuk menemukan arah Ka'bah."
          icon={Navigation}
        />
      </div>

      {/* Main Compass UI */}
      <div className="relative group">
        {/* Glow Effect */}
        <div className="absolute inset-0 bg-accent-indigo/20 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        
        <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
          {/* Static Outer Ring */}
          <div className="absolute inset-0 rounded-full border-4 border-gray-100 shadow-inner" />
          
          {/* Compass Markings */}
          <div className="absolute inset-4 rounded-full border border-black/5 opacity-40">
            {[0, 90, 180, 270].map(deg => (
              <div 
                key={deg}
                className="absolute inset-0 flex items-start justify-center"
                style={{ transform: `rotate(${deg}deg)` }}
              >
                <div className="w-1 h-3 bg-text-muted rounded-full mt-2" />
              </div>
            ))}
          </div>

          {/* Rotating Compass */}
          <motion.div 
            style={{ rotate: rotation }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Ka'bah Indicator */}
            <div className="absolute -top-12 flex flex-col items-center gap-2">
               <div className="w-12 h-12 bg-black rounded-xl shadow-2xl flex items-center justify-center text-accent-gold border-2 border-accent-gold/20">
                  <span className="font-amiri text-2xl">🕋</span> {/* Using emoji here but wrapped in a nice box */}
               </div>
               <div className="w-1 h-20 bg-gradient-to-t from-accent-indigo to-transparent" />
            </div>

            {/* Compass Needle */}
            <div className="w-1.5 h-full py-4 relative flex flex-col items-center justify-between">
              <div className="w-4 h-4 bg-accent-indigo rounded-full shadow-lg z-20" />
              <div className="w-full h-1/2 bg-accent-indigo rounded-full" />
              <div className="w-full h-1/2 bg-gray-200 rounded-full" />
            </div>
            
            {/* Cardinal Points */}
            <div className="absolute inset-10 text-[10px] font-black text-text-muted/40 uppercase tracking-widest">
              <span className="absolute top-0 left-1/2 -translate-x-1/2">N</span>
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-accent-indigo">S</span>
              <span className="absolute left-0 top-1/2 -translate-y-1/2">W</span>
              <span className="absolute right-0 top-1/2 -translate-y-1/2">E</span>
            </div>
          </motion.div>

          {/* Center Indicator */}
          <div className="absolute w-64 h-64 md:w-80 md:h-80 border-[16px] border-accent-indigo/5 rounded-full pointer-events-none" />
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        <GlassCard className="p-6 flex items-center gap-4">
          <div className="p-3 bg-accent-teal/10 text-accent-teal rounded-xl">
             <MapPin size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Lokasi Sekarang</p>
            <p className="text-sm font-bold text-text-primary">Jakarta, Indonesia</p>
          </div>
        </GlassCard>

        <GlassCard className="p-6 flex items-center gap-4">
          <div className="p-3 bg-accent-gold/10 text-accent-gold rounded-xl">
             <Compass size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-text-muted uppercase tracking-widest">Arah Kiblat</p>
            <p className="text-sm font-bold text-text-primary">295° (Barat Laut)</p>
          </div>
        </GlassCard>
      </div>

      {/* Actions */}
      <div className="flex flex-col items-center gap-6">
        <button 
          onClick={handleCalibrate}
          disabled={isCalibrating}
          className="flex items-center gap-3 px-10 py-4 bg-accent-indigo text-white font-bold rounded-2xl shadow-xl shadow-accent-indigo/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
        >
          {isCalibrating ? (
            <RefreshCw size={20} className="animate-spin" />
          ) : (
            <Smartphone size={20} />
          )}
          <span>{isCalibrating ? 'Mengalibrasi...' : 'Kalibrasi Sensor'}</span>
        </button>

        <div className="flex items-center gap-2 text-xs text-text-muted font-medium bg-gray-50 px-4 py-2 rounded-lg">
          <Info size={14} className="text-accent-indigo" />
          <span>Pastikan kamu berada jauh dari logam atau medan magnet.</span>
        </div>
      </div>
    </div>
  );
}
