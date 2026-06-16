import { writeFileSync } from 'fs';
import { mkdirSync } from 'fs';

const TOTAL_SURAHS = 114;
const API_BASE = 'https://equran.id/api/v2/surat';
const OUTPUT = 'src/data/quran-full.json';

const allSurahs = [];

for (let id = 1; id <= TOTAL_SURAHS; id++) {
  process.stdout.write(`Downloading surah ${id}/${TOTAL_SURAHS}...`);
  try {
    const res = await fetch(`${API_BASE}/${id}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const data = json.data;
    allSurahs.push({
      nomor: data.nomor,
      nama: data.nama,
      namaLatin: data.namaLatin,
      jumlahAyat: data.jumlahAyat,
      tempatTurun: data.tempatTurun,
      arti: data.arti,
      deskripsi: data.deskripsi,
      ayat: data.ayat.map(a => ({
        nomorAyat: a.nomorAyat,
        teksArab: a.teksArab,
        teksLatin: a.teksLatin,
        teksIndonesia: a.teksIndonesia,
      })),
    });
    process.stdout.write(' OK\n');
  } catch (err) {
    process.stdout.write(` FAILED: ${err.message}\n`);
    // Retry once after 2s
    await new Promise(r => setTimeout(r, 2000));
    process.stdout.write(`  Retrying surah ${id}...`);
    try {
      const res = await fetch(`${API_BASE}/${id}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const data = json.data;
      allSurahs.push({
        nomor: data.nomor,
        nama: data.nama,
        namaLatin: data.namaLatin,
        jumlahAyat: data.jumlahAyat,
        tempatTurun: data.tempatTurun,
        arti: data.arti,
        deskripsi: data.deskripsi,
        ayat: data.ayat.map(a => ({
          nomorAyat: a.nomorAyat,
          teksArab: a.teksArab,
          teksLatin: a.teksLatin,
          teksIndonesia: a.teksIndonesia,
        })),
      });
      process.stdout.write(' OK\n');
    } catch (err2) {
      process.stdout.write(` FAILED: ${err2.message}\n`);
    }
  }
  // Small delay to be nice to the API
  await new Promise(r => setTimeout(r, 200));
}

mkdirSync('src/data', { recursive: true });
writeFileSync(OUTPUT, JSON.stringify(allSurahs, null, 2));
console.log(`\nDone! ${allSurahs.length} surahs saved to ${OUTPUT}`);
console.log(`File size: ${(Buffer.byteLength(JSON.stringify(allSurahs)) / 1024 / 1024).toFixed(2)} MB`);
