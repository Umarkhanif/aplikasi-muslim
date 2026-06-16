/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const mockUser = {
  name: "Ahmad Fauzan",
  avatar: "/assets/images/avatar.svg",
  streak: 14,
  level: "Madya",
  levelProgress: 61,        // persen menuju level berikutnya (Khusyu)
  points: 3240,
  pointsDeltaWeekly: +80,
  location: { lat: -6.2088, lng: 106.8456 }, // Jakarta — untuk hitung waktu sholat
  isPrivateMode: false,     // Mode Privat: progress hanya kelihatan diri sendiri
};

export const mockPrayerToday = {
  nextPrayer: { name: "Ashar", timeISO: "2024-01-15T15:28:00+07:00", countdown: "1j 47m" },
  schedule: [
    { name: "Subuh",   time: "04:21", done: true  },
    { name: "Dzuhur",  time: "12:04", done: true  },
    { name: "Ashar",   time: "15:28", done: false },
    { name: "Maghrib", time: "18:12", done: false },
    { name: "Isya",    time: "19:24", done: false },
  ],
  consistency: 94, // persen konsistensi 30 hari terakhir
};

export const mockStats = {
  sholatConsistency: { value: "5/5", label: "Sholat Hari Ini", trend: null },
  dzikirAccuracy:    { value: "78%", label: "Akurasi Dzikir", trend: "+4%" },
  srsAlert:          { value: 87,    label: "Ayat Jatuh Tempo", trend: null },
  weeklyTarget:      { value: "5×",  label: "Target Mingguan", trend: "tercapai" },
};

export const mockModules = [
  {
    id: "flashcard-srs",
    title: "Flashcard SRS",
    subtitle: "Dzikir & Ayat pilihan",
    badge: "Smart-Recall",
    duration: "~15 menit",
    points: 20,
    icon: "BrainCircuit",
    color: "teal",
    alertCount: 87,
  },
  {
    id: "writing-canvas",
    title: "Latihan Menulis Ayat",
    subtitle: "Canvas digital interaktif",
    badge: null,
    duration: "~10 menit",
    points: 15,
    icon: "PenLine",
    color: "indigo",
    alertCount: null,
  },
  {
    id: "tilawah-record",
    title: "Tilawah & Rekaman",
    subtitle: "Audio native + record",
    badge: null,
    duration: "~10 menit",
    points: 15,
    icon: "Mic2",
    color: "gold",
    alertCount: null,
  },
  {
    id: "fiqh-quiz",
    title: "Kuis Fiqih Harian",
    subtitle: "Multiplayer keluarga",
    badge: "Live",
    duration: "5 menit",
    points: 25,
    icon: "Trophy",
    color: "indigo",
    alertCount: null,
  },
];

export const mockProgress = {
  levels: [
    { name: "Pemula",  percent: 94, color: "teal"   },
    { name: "Madya",   percent: 61, color: "indigo"  },
    { name: "Khusyu",  percent: 18, color: "gold"    },
  ],
  skills: [
    { name: "Sholat Fardhu", percent: 94, icon: "Mosque" },
    { name: "Sholat Sunnah", percent: 62, icon: "Moon" },
    { name: "Baca Quran",    percent: 78, icon: "BookOpen" },
    { name: "Dzikir",        percent: 55, icon: "Heart" },
    { name: "Puasa Sunnah",  percent: 40, icon: "Leaf" },
    { name: "Sedekah",       percent: 33, icon: "Hand" },
  ],
};

export const mockBadges = [
  { id: "sholat-consistent", label: "Sholat Konsisten",  icon: "Award", unlocked: true  },
  { id: "quran-reader",      label: "Quran Reader",      icon: "Book", unlocked: true  },
  { id: "dzikir-master",     label: "Dzikir Master",     icon: "Star", unlocked: true  },
  { id: "streak-2week",      label: "2-Week Streak",     icon: "Flame", unlocked: true  },
  { id: "level-madya",       label: "Level Madya",       icon: "Trophy", unlocked: true  },
  { id: "tahajud-starter",   label: "Tahajud Starter",   icon: "Moon", unlocked: false },
];

export const mockFamily = [
  { rank: 1, name: "Ayah",         points: 4100, isCurrentUser: false },
  { rank: 2, name: "Ahmad Fauzan", points: 3240, isCurrentUser: true },
  { rank: 3, name: "Kakak Risa",   points: 2890, isCurrentUser: false },
  { rank: 4, name: "Ibu",          points: 2540, isCurrentUser: false },
  { rank: 5, name: "Adik Umar",    points: 1980, isCurrentUser: false },
];

export const mockSettings = {
  prayerReminder:    true,
  streakAlert:       true,
  familyNotif:       false,
  privateMode:       false,
  largeFontMode:     false,
};
