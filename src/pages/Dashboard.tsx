/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { Suspense, lazy } from 'react';
import HeroGreeting from '../components/islamic/HeroGreeting';
import PrayerTimer from '../components/islamic/PrayerTimer';
import StatsGrid from '../components/islamic/StatsGrid';
import Skeleton from '../components/ui/Skeleton';

// Lazy load sections under the fold
const SRSBanner = lazy(() => import('../components/islamic/SRSBanner'));
const PrayerTimes = lazy(() => import('../components/islamic/PrayerTimes'));
const DailyHadith = lazy(() => import('../components/islamic/DailyHadith'));
const ModuleGrid = lazy(() => import('../components/islamic/ModuleGrid'));
const ProgressBars = lazy(() => import('../components/islamic/ProgressBars'));
const BadgeShelf = lazy(() => import('../components/islamic/BadgeShelf'));
const FamilyRanking = lazy(() => import('../components/islamic/FamilyRanking'));
const SettingsDrawer = lazy(() => import('../components/islamic/SettingsDrawer'));

import SectionHeader from '../components/ui/SectionHeader';
import { Calendar, HeartPulse, Brain, Users, Sparkles } from 'lucide-react';

export default function IslamicDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-5 sm:py-10 space-y-7 sm:space-y-12">
      <HeroGreeting />
      
      <section className="space-y-4 sm:space-y-6">
        <SectionHeader 
          title="Ibadah Hari Ini" 
          subtitle="Waktunya menjaga kualitas sholatmu tepat waktu."
          icon={Calendar} 
        />
        <div className="grid grid-cols-1 gap-4 sm:gap-6">
          <PrayerTimer />
          <Suspense fallback={<Skeleton variant="card" className="h-40" />}>
            <PrayerTimes />
          </Suspense>
        </div>
      </section>
      
      <section className="space-y-4 sm:space-y-6">
        <SectionHeader 
          title="Inspirasi & Progres" 
          subtitle="Sedikit demi sedikit, lama-lama menjadi berkah."
          icon={HeartPulse} 
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          <Suspense fallback={<Skeleton variant="card" className="h-48" />}>
            <DailyHadith />
          </Suspense>
          <StatsGrid />
        </div>
      </section>

      <Suspense fallback={<Skeleton variant="card" className="h-32" />}>
        <SRSBanner />
      </Suspense>

      <section className="space-y-4 sm:space-y-6">
        <SectionHeader 
          title="Update Goal" 
          subtitle="Monitoring progres dan capaian ibadahmu secara real-time."
          icon={Brain}
        />
        <Suspense fallback={<Skeleton variant="card" className="h-[400px]" />}>
          <ProgressBars />
        </Suspense>
      </section>

      <section className="space-y-4 sm:space-y-6">
        <SectionHeader 
          title="Mulai Belajar" 
          subtitle="Perdalam ilmu agama dengan kurikulum yang menyenangkan."
          icon={Brain} 
          actionLabel="Lihat Semua Kurikulum"
        />
        <Suspense fallback={<Skeleton variant="card" className="h-80" />}>
          <ModuleGrid />
        </Suspense>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        <div className="lg:col-span-2 space-y-4 sm:space-y-6">
          <SectionHeader 
            title="Keluarga & Komunitas" 
            subtitle="Berlomba-lomba dalam kebaikan bersama keluarga."
            icon={Users} 
          />
          <Suspense fallback={<Skeleton variant="card" className="h-96" />}>
            <FamilyRanking />
          </Suspense>
        </div>
        <div className="space-y-4 sm:space-y-6">
          <SectionHeader 
            title="Pencapaian" 
            subtitle="Reward atas keistiqomahanmu."
            icon={Sparkles}
          />
          <Suspense fallback={<Skeleton variant="card" className="h-full" />}>
            <BadgeShelf />
          </Suspense>
        </div>
      </div>

      <Suspense fallback={<Skeleton variant="card" className="h-40" />}>
        <SettingsDrawer />
      </Suspense>

      <div className="pb-20 text-center border-t border-black/5 pt-10">
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-text-muted/30">
          Niyyah &copy; MMXXVI • Made with Ikhlas
        </p>
      </div>
    </div>
  );
}

