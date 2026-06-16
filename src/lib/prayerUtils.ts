/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Utilitas untuk menghitung waktu sholat (Offline/Lokal).
 * Menggunakan library `adhan` untuk perhitungan astronomi tanpa internet.
 */

import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';

const DEFAULT_LAT = -6.2088; // Jakarta
const DEFAULT_LNG = 106.8456;

export function getPrayerSchedule(lat = DEFAULT_LAT, lng = DEFAULT_LNG, date = new Date()) {
  const coordinates = new Coordinates(lat, lng);
  const params = CalculationMethod.Singapore(); // Sering digunakan di Asia Tenggara / kemenag approximate
  const prayerTimes = new PrayerTimes(coordinates, date, params);

  const now = new Date();
  
  const schedule = [
    { name: "Subuh",   time: formatTime(prayerTimes.fajr),   done: prayerTimes.fajr < now, date: prayerTimes.fajr },
    { name: "Terbit",  time: formatTime(prayerTimes.sunrise), done: prayerTimes.sunrise < now, date: prayerTimes.sunrise },
    { name: "Dzuhur",  time: formatTime(prayerTimes.dhuhr),  done: prayerTimes.dhuhr < now, date: prayerTimes.dhuhr },
    { name: "Ashar",   time: formatTime(prayerTimes.asr),    done: prayerTimes.asr < now, date: prayerTimes.asr },
    { name: "Maghrib", time: formatTime(prayerTimes.maghrib), done: prayerTimes.maghrib < now, date: prayerTimes.maghrib },
    { name: "Isya",    time: formatTime(prayerTimes.isha),   done: prayerTimes.isha < now, date: prayerTimes.isha },
  ];

  return schedule.filter(p => p.name !== "Terbit"); // Filter out sunrise from main display if desired
}

export function getNextPrayer(lat = DEFAULT_LAT, lng = DEFAULT_LNG) {
  const coordinates = new Coordinates(lat, lng);
  const params = CalculationMethod.Singapore();
  const date = new Date();
  const prayerTimes = new PrayerTimes(coordinates, date, params);
  
  const next = prayerTimes.nextPrayer(); // returns 'fajr', 'dhuhr', etc.
  if (next === 'none') {
    // Tomorrow's Fajr
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowPrayerTimes = new PrayerTimes(coordinates, tomorrow, params);
    return {
      name: "Subuh",
      timeISO: tomorrowPrayerTimes.fajr.toISOString(),
    };
  }

  const nextPrayerTime = prayerTimes.timeForPrayer(next);
  
  const prayerNames: Record<string, string> = {
    fajr: 'Subuh',
    sunrise: 'Terbit',
    dhuhr: 'Dzuhur',
    asr: 'Ashar',
    maghrib: 'Maghrib',
    isha: 'Isya'
  };

  return {
    name: prayerNames[next] || next,
    timeISO: nextPrayerTime ? nextPrayerTime.toISOString() : "",
  };
}

function formatTime(date: Date) {
  return date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false });
}

export function formatCountdown(isoString: string) {
  if (!isoString) return "";
  const target = new Date(isoString).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) return "Waktunya Sholat";

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) return `${hours}j ${minutes}m`;
  return `${minutes}m`;
}
