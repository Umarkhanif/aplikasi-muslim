/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mockSettings } from './mockData';

interface IslamicStore {
  // Settings state
  settings: typeof mockSettings;
  updateSetting: (key: keyof typeof mockSettings, value: boolean | string) => void;

  // Privacy state
  isPrivateMode: boolean;
  togglePrivateMode: () => void;

  // UI state
  isLargeFontMode: boolean;
  toggleLargeFont: () => void;

  // Location State
  location: { lat: number; lng: number; name: string } | null;
  setLocation: (lat: number, lng: number, name: string) => void;
  fetchLocation: () => Promise<void>;

  // Activity Filter
  activeFilter: 'all' | 'sholat' | 'quran' | 'dzikir';
  setFilter: (filter: 'all' | 'sholat' | 'quran' | 'dzikir') => void;

  // Sidebar state
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;

  // Connection mode (Online / Offline capability)
  isOnline: boolean;
  isSimulatedOffline: boolean;
  setOnline: (online: boolean) => void;
  setSimulatedOffline: (simulated: boolean) => void;

  // Gamification & User progress
  points: number;
  streak: number;
  level: string;
  addPoints: (amount: number) => void;
}

export const useIslamicStore = create<IslamicStore>()(
  persist(
    (set) => ({
      sidebarOpen: false,
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),

      // Connection
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      isSimulatedOffline: false,
      setOnline: (isOnline) => set({ isOnline }),
      setSimulatedOffline: (isSimulatedOffline) => set({ isSimulatedOffline }),

      // Settings
      settings: mockSettings,
      updateSetting: (key, value) => 
        set((state) => ({
          settings: { ...state.settings, [key]: value }
        })),

      // Privacy
      isPrivateMode: mockSettings.privateMode,
      togglePrivateMode: () => 
        set((state) => ({
          isPrivateMode: !state.isPrivateMode,
          settings: { ...state.settings, privateMode: !state.isPrivateMode }
        })),

      // UI
      isLargeFontMode: mockSettings.largeFontMode,
      toggleLargeFont: () => 
        set((state) => ({ 
          isLargeFontMode: !state.isLargeFontMode,
          settings: { ...state.settings, largeFontMode: !state.isLargeFontMode }
        })),

      // Location
      location: null,
      setLocation: (lat, lng, name) => set({ location: { lat, lng, name } }),
      fetchLocation: async () => {
        if (!navigator.geolocation) return;
        
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 10000 });
          });
          
          set({
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
              name: "Lokasi Anda",
            }
          });
        } catch (error) {
          console.warn("Gagal mendapatkan lokasi. Menggunakan default (Jakarta).");
        }
      },

      // Filters
      activeFilter: 'all',
      setFilter: (activeFilter) => set({ activeFilter }),

      // Gamification
      points: 3240,
      streak: 14,
      level: "Madya",
      addPoints: (amount) => set((state) => {
        const nextPoints = state.points + amount;
        let nextLevel = state.level;
        if (nextPoints >= 5000) nextLevel = "Khusyu";
        else if (nextPoints >= 3000) nextLevel = "Madya";
        else nextLevel = "Pemula";
        return { points: nextPoints, level: nextLevel };
      }),
    }),
    {
      name: 'niyyah-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        settings: state.settings,
        isPrivateMode: state.isPrivateMode,
        isLargeFontMode: state.isLargeFontMode,
        location: state.location,
        points: state.points,
        streak: state.streak,
        level: state.level,
      }),
    }
  )
);
