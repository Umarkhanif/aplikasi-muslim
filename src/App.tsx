/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Sidebar from './components/ui/Sidebar';
import TopBar from './components/ui/TopBar';
import Dashboard from './pages/Dashboard';
import LearnPage from './pages/Learn';
import QuranPage from './pages/Quran';
import FamilyPage from './pages/Family';
import SettingsPage from './pages/Settings';
import FeaturesPage from './pages/Features';
import TasbihPage from './pages/Tasbih';
import QiblaPage from './pages/Qibla';
import DzikirPage from './pages/Dzikir';
import DoaPage from './pages/Doa';
import ZakatPage from './pages/Zakat';
import InfaqPage from './pages/Infaq';
import { useIslamicStore } from './lib/store';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, scale: 0.99, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 1.01, y: -10 }}
        transition={{ 
          duration: 0.5, 
          ease: [0.16, 1, 0.3, 1] // Custom refined ease
        }}
        className="w-full relative"
      >
        <Routes location={location}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/quran" element={<QuranPage />} />
          <Route path="/family" element={<FamilyPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/tasbih" element={<TasbihPage />} />
          <Route path="/qibla" element={<QiblaPage />} />
          <Route path="/dzikir" element={<DzikirPage />} />
          <Route path="/doa" element={<DoaPage />} />
          <Route path="/zakat" element={<ZakatPage />} />
          <Route path="/infaq" element={<InfaqPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const { setOnline, fetchLocation } = useIslamicStore();

  useEffect(() => {
    // Fetch user location for offline prayer calculation
    fetchLocation();
    
    const handleOnline = () => setOnline(true);
    const handleOffline = () => setOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Initial check
    if (typeof navigator !== 'undefined') {
      setOnline(navigator.onLine);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [setOnline, fetchLocation]);

  return (
    <Router>
      <div className="flex bg-bg-base min-h-screen overflow-hidden selection:bg-accent-teal/10 selection:text-accent-teal">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto overflow-x-hidden scroll-smooth">
          <TopBar />
          <main className="flex-1 w-full px-4 md:px-10 lg:px-12 xl:px-20 py-8 lg:py-12">
            <div className="max-w-[1600px] mx-auto">
              <AnimatedRoutes />
            </div>
          </main>
        </div>
      </div>
    </Router>
  );
}


