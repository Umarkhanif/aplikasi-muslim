/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Utensils, Heart, Home, Moon, Sun, Star, Shield, 
  Map, Award, BookOpen, Stethoscope, Briefcase, Eye, HelpCircle
} from 'lucide-react';

export interface DoaItem {
  id: number;
  title: string;
  category: string;
  iconName: string; // Will match with a helper icon resolver
  arabic: string;
  latin?: string;
  translation: string;
  source?: string;
}

export interface DzikirItem {
  id: number;
  arabic: string;
  latin?: string;
  translation: string;
  count: number;
  source?: string;
}

export const CATEGORIES_DOA = [
  'Semua', 
  'Harian', 
  'Keluarga', 
  'Ibadah', 
  'Perjalanan', 
  'Kesehatan & Perlindungan', 
  'Ilmu & Rezeki'
];

export const DOA_MASSIVE_DATA: DoaItem[] = [
  { 
    id: 1, 
    title: "Doa Sebelum Makan", 
    category: "Harian", 
    iconName: "Utensils",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    latin: "Allahumma baarika lanaa fiimaa razaqtanaa wa qinaa 'adzaaban naar.",
    translation: "Ya Allah, berkahilah kami atas rezeki yang telah Engkau berikan kepada kami dan jagalah kami dari siksa api neraka.",
    source: "HR. Ibnu Sunni"
  },
  { 
    id: 2, 
    title: "Doa Sesudah Makan", 
    category: "Harian", 
    iconName: "Utensils",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ",
    latin: "Alhamdu lillahil ladzii ath'amanaa wa saqaanaa wa ja'alanaa muslimiin.",
    translation: "Segala puji bagi Allah yang telah memberi kami makan dan minum, serta menjadikan kami termasuk golongan orang-orang muslim.",
    source: "HR. Abu Dawud & Tirmidzi"
  },
  { 
    id: 3, 
    title: "Doa Kedua Orang Tua", 
    category: "Keluarga", 
    iconName: "Heart",
    arabic: "رَبِّ اغْفِرْ لِي وَلِواَلِدَيَّ وَارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    latin: "Rabbighfir lii wa liwaalidayya warhamhumaa kamaa rabbayaanii shaghiiraa.",
    translation: "Wahai Tuhanku, ampunilah aku dan kedua orang tuaku, sayangilah mereka sebagaimana mereka menyayangiku sewaktu kecil.",
    source: "QS. Al-Isra: 24"
  },
  { 
    id: 4, 
    title: "Doa Keluar Rumah", 
    category: "Harian", 
    iconName: "Home",
    arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    latin: "Bismillaahi tawakkaltu 'alallaahi laa hawla wa laa quwwata illaa billaah.",
    translation: "Dengan nama Allah, aku bertawakal kepada Allah, tiada daya dan kekuatan kecuali dengan pertolongan Allah.",
    source: "HR. Abu Dawud"
  },
  { 
    id: 5, 
    title: "Doa Masuk Rumah", 
    category: "Harian", 
    iconName: "Home",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
    latin: "Allahumma inni as-aluka khairal mauliji wa khairal makhraji bismillahi walajnaa wa bismillahi kharajnaa wa 'alallahi rabbina tawakkalnaa.",
    translation: "Ya Allah, aku memohon kepada-Mu kebaikan tempat masuk dan kebaikan tempat keluar. Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Allah Tuhan kami, kami bertawakal.",
    source: "HR. Abu Dawud"
  },
  { 
    id: 6, 
    title: "Doa Sebelum Tidur", 
    category: "Harian", 
    iconName: "Moon",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَحْيَا وَأَمُوتُ",
    latin: "Bismika allaahumma ahyaa wa amuutu.",
    translation: "Dengan nama-Mu, ya Allah, aku hidup dan aku mati.",
    source: "HR. Bukhari & Muslim"
  },
  { 
    id: 7, 
    title: "Doa Bangun Tidur", 
    category: "Harian", 
    iconName: "Sun",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    latin: "Alhamdu lillahil ladzii ahyaanaa ba'da maa amaatanaa wa ilaihin nusyuur.",
    translation: "Segala puji bagi Allah yang telah menghidupkan kembali kami setelah mematikan kami, dan hanya kepada-Nya kami akan dibangkitkan.",
    source: "HR. Bukhari"
  },
  { 
    id: 8, 
    title: "Doa Sapu Jagat (Kebaikan Dunia Akhirat)", 
    category: "Ibadah", 
    iconName: "Star",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    latin: "Rabbanaa aatinaa fid dunyaa hasanataw wa fil aakhirati hasanataw wa qinaa 'adzaaban naar.",
    translation: "Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan peliharalah kami dari siksa neraka.",
    source: "QS. Al-Baqarah: 201"
  },
  { 
    id: 9, 
    title: "Doa Naik Kendaraan", 
    category: "Perjalanan", 
    iconName: "Map",
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ",
    latin: "Subhaanal ladzii sakhkhara lanaa haadzaa wa maa kunnaa lahu muqriniin, wa innaa ilaa rabbina lamunqalibuun.",
    translation: "Maha Suci Allah yang telah menundukkan semua ini bagi kami padahal kami sebelumnya tidak mampu menguasainya, dan sesungguhnya kami akan kembali kepada Tuhan kami.",
    source: "QS. Az-Zukhruf: 13-14"
  },
  { 
    id: 10, 
    title: "Doa Memohon Kelapangan Hati & Urusan", 
    category: "Ibadah", 
    iconName: "Award",
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي يَفْقَهُوا قَوْلِي",
    latin: "Rabbisy rahii shadrii wa yassir lii amrii wahlul 'uqdatan min lisaanii yafqahuu qaulii.",
    translation: "Ya Tuhanku, lapangkanlah dadaku, dan mudahkanlah untukku urusanku, dan lepaskanlah kekakuan dari lidahku, agar mereka mengerti perkataanku.",
    source: "QS. Thaha: 25-28"
  },
  { 
    id: 11, 
    title: "Doa Penerang Hati & Tambah Ilmu", 
    category: "Ilmu & Rezeki", 
    iconName: "BookOpen",
    arabic: "رَّبِّ زِدْنِي عِلْمًا وَارْزُقْنِي فَهْمًا",
    latin: "Rabbi zidnii 'ilmaa warzuqnii fahmaa.",
    translation: "Ya Tuhanku, tambahkanlah kepadaku ilmu pengetahuan dan berilah aku karunia untuk memahaminya.",
    source: "QS. Thaha: 114"
  },
  { 
    id: 12, 
    title: "Doa Memohon Rezeki yang Baik & Halal", 
    category: "Ilmu & Rezeki", 
    iconName: "Briefcase",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا",
    latin: "Allahumma inni as-aluka 'ilman naafi'an, wa rizqan thayyiban, wa 'amalan mutaqabbalan.",
    translation: "Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang baik (halal), dan amal yang diterima.",
    source: "HR. Ibnu Majah"
  },
  { 
    id: 13, 
    title: "Doa Mohon Perlindungan dari Penyakit Berat", 
    category: "Kesehatas & Perlindungan", 
    iconName: "Stethoscope",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبَرَصِ وَالْجُنُونِ وَالْجُذَامِ وَمِنْ سَيِّئِ الْأَسْقَامِ",
    latin: "Allahumma inni a'udzu bika minal barashi, wal junuuni, wal judzaami, wa min sayyi-il asqaam.",
    translation: "Ya Allah, aku berlindung kepada-Mu dari penyakit sopak (belang), gila, kusta, dan dari segala penyakit yang buruk.",
    source: "HR. Abu Dawud"
  },
  { 
    id: 14, 
    title: "Doa Perlindungan dari Kesulitan & Hutang", 
    category: "Kesehatan & Perlindungan", 
    iconName: "Shield",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَأَعُوذُ بِكَ مِنَ الْعَجْزِ وَالْكَسَلِ وَأَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْعُخْلِ وَأَعُوذُ بِكَ مِنْ غَلَبَةِ الدَّيْنِ وَقَهْرِ الرِّجَالِ",
    latin: "Allahumma inni a'udzu bika minal hammi wal hazan, wa a'udzu bika minal 'ajzi wal kasal, wa a'udzu bika minal jubni wal bukhl, wa a'udzu bika min ghalabatid daini wa qahrir rijaal.",
    translation: "Ya Allah, aku berlindung kepada-Mu dari kegelisahan dan kesedihan, kemalasan dan kelemahan, sifat bakhil dan penakut, lilitan hutang dan penindasan orang.",
    source: "HR. Bukhari"
  },
  { 
    id: 15, 
    title: "Doa Masuk Masjid", 
    category: "Ibadah", 
    iconName: "Home",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    latin: "Allahummaftah lii abwaaba rahmatik.",
    translation: "Ya Allah, bukakanlah bagiku pintu-pintu rahmat-Mu.",
    source: "HR. Muslim"
  },
  { 
    id: 16, 
    title: "Doa Keluar Masjid", 
    category: "Ibadah", 
    iconName: "Home",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    latin: "Allahumma innii as-aluka min fadblik.",
    translation: "Ya Allah, sesungguhnya aku memohon keutamaan dari-Mu.",
    source: "HR. Muslim"
  },
  { 
    id: 17, 
    title: "Doa Istikharah (Mohon Petunjuk Pilihan)", 
    category: "Umum", 
    iconName: "HelpCircle",
    arabic: "اللَّهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ وَأَسْأَلُكَ مِنْ فَضْلِكَ الْعَظِيمِ",
    latin: "Allahumma inni astakhiiruka bi'ilmika, wa astaqdiruka biqudratika, wa as-aluka min fadhlikal 'azhiim...",
    translation: "Ya Allah, sesungguhnya aku meminta pilihan yang terbaik kepada-Mu dengan ilmu-Mu, dan aku memohon kekuatan dengan kekuatan-Mu, dan aku meminta keutamaan-Mu yang besar...",
    source: "HR. Bukhari"
  }
];

export const DZIKIR_MASSIVE_DATA = {
  morning: [
    { 
      id: 1, 
      arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...", 
      latin: "Allahu laa ilaaha illa Huwal Hayyul Qayyum, laa ta'khudzuhu sinatuw wa laa naum...",
      translation: "Ayat Kursi: Allah, tidak ada Tuhan melainkan Dia Yang Hidup kekal lagi terus menerus mengurus (makhluk-Nya)... (Dibaca 1x untuk perlindungan sampai sore)", 
      count: 1,
      source: "HR. An-Nasa'i"
    },
    {
      id: 2,
      arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ ... قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ... قُل * أَعُوذُ بِرَبِّ النَّاسِ",
      latin: "Membaca Surah Al-Ikhlas, Al-Falaq, dan An-Nas.",
      translation: "Segala puji bagi Allah. Membaca Al-Ikhlas, Al-Falaq, An-Nas secara lengkap masing-masing 3 kali pada waktu pagi dan petang, akan mencukupkanmu dari segala sesuatu.",
      count: 3,
      source: "HR. Abu Dawud & Tirmidzi"
    },
    { 
      id: 3, 
      arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَـهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ", 
      latin: "Ashbahnaa wa ashbahal mulku lillaahi wal hamdu lillaahi, laa ilaaha illallaahu wahdahu laa syariika lah...",
      translation: "Kami telah memasuki waktu pagi dan kerajaan hanya milik Allah, segala puji bagi Allah. Tidak ada sembahan yang berhak disembah selain Allah Yang Maha Esa...", 
      count: 1,
      source: "HR. Muslim"
    },
    { 
      id: 4, 
      arabic: "اللَّهُمَّ أَنْتَ رَبِّيْ لاَ إِلَـهَ إِلاَّ أَنْتَ، خَلَقْتَنِيْ وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوْذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوْءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوْءُ بِذَنْبِيْ فَاغْفِرْ لِيْ فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوْبَ إِلاَّ أَنْتَ", 
      latin: "Sayyidul Istighfar: Allahumma Anta Rabbii laa ilaaha illa Anta, khalaqtanii wa ana 'abduka...",
      translation: "Ya Allah, Engkau adalah Rabbku, tiada sembahan yang berhak disembah kecuali Engkau. Engkau-lah yang menciptakanku dan aku adalah hamba-Mu. Aku menetapi perjanjian-Mu...", 
      count: 1,
      source: "HR. Bukhari (Pemimpin Istighfar)"
    },
    { 
      id: 5, 
      arabic: "اللَّهُمَّ عافِنِِي فِي بَدَنِي، اللَّهُمَّ عافِنِي فِي سَمْعِي، اللَّهُمَّ عافِنِي فِي بَصَرِي، لا إِلهَ إِلاَّ أَنْتَ", 
      latin: "Allahumma 'aafinii fii badanii, Allahumma 'aafinii fii sam'ii, Allahumma 'aafinii fii basharii, laa ilaaha illa Anta.",
      translation: "Ya Allah, afiatkanlah (peliharalah) badanku, Ya Allah, afiatkanlah pendengaranku, Ya Allah, afiatkanlah penglihatanku, tiada ilah yang berhak disembah selain Engkau.", 
      count: 3,
      source: "HR. Abu Dawud"
    },
    { 
      id: 6, 
      arabic: "سُبْحَانَ اللهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ", 
      latin: "Subhaanallaahi wa bihamdihi: 'Adada khalqihi, wa ridhaa nafsihi, wa zinata 'arsyihi, wa midaada kalimaatihi.",
      translation: "Maha Suci Allah dan segala puji bagi-Nya, sebanyak bilangan makhluk-Nya, sesuai keridhaan diri-Nya, seberat timbangan 'Arsy-Nya, dan sepanjang kalimat-Nya.", 
      count: 3,
      source: "HR. Muslim"
    },
    {
      id: 7,
      arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
      latin: "Bismillahilladzii laa yadhurru ma'asmihi syai-un fil ardhi wa laa fis samaa-i wa Huwas Samii'ul 'Aliim.",
      translation: "Dengan nama Allah yang bila disebut, segala sesuatu di bumi & langit tidak akan berbahaya, dan Dia-lah Yang Maha Mendengar lagi Maha Mengetahui.",
      count: 3,
      source: "HR. Abu Dawud & Tirmidzi (Pelindung dari bahaya mendadak)"
    },
    {
      id: 8,
      arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
      latin: "Ya Hayyu Ya Qayyuumu birahmatika astaghiitsu, ash-lih lii sya'nii kullahu wa laa takilnii ilaa nafsi tharfata 'ain.",
      translation: "Wahai Rabb Yang Maha Hidup, Yang Maha Berdiri Sendiri, dengan rahmat-Mu aku meminta pertolongan, perbaikilah seluruh urusanku dan jangan Engkau serahkan aku kepada diriku sendiri walau sekejap mata.",
      count: 1,
      source: "HR. Hakim"
    }
  ],
  evening: [
    { 
      id: 1, 
      arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ...", 
      latin: "Allahu laa ilaaha illa Huwal Hayyul Qayyum...",
      translation: "Ayat Kursi: Dibaca 1x untuk perlindungan dari setan hingga pagi hari.", 
      count: 1,
      source: "HR. An-Nasa'i"
    },
    {
      id: 2,
      arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ. قُلْ هُوَ اللَّهُ أَحَدٌ ... قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ... قُل * أَعُوذُ بِرَبِّ النَّاسِ",
      latin: "Membaca Surah Al-Ikhlas, Al-Falaq, dan An-Nas.",
      translation: "Membaca Al-Ikhlas, Al-Falaq, An-Nas masing-masing 3 kali di sore hari untuk perlindungan menyeluruh.",
      count: 3,
      source: "HR. Abu Dawud & Tirmidzi"
    },
    { 
      id: 3, 
      arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَـهَ إِلاَّ اللهُ وَحْدَهُ لاَ شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيْرٌ", 
      latin: "Amsainaa wa amsal mulku lillaahi wal hamdu lillaahi, laa ilaaha illallaahu wahdahu laa syariika lah...",
      translation: "Kami telah memasuki waktu petang dan kerajaan hanya milik Allah, segala puji bagi Allah...", 
      count: 1,
      source: "HR. Muslim"
    },
    { 
      id: 4, 
      arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوْتُ، وَإِلَيْكَ الْمَصِيْرُ", 
      latin: "Allahumma bika amsainaa, wa bika ashbahnaa, wa bika nahyaa, wa bika namuutu, wa ilaikal mashiir.",
      translation: "Ya Allah, dengan pertolongan-Mu kami memasuki waktu sore, dengan pertolongan-Mu kami memasuki waktu pagi, dengan-Mu kami hidup, dengan-Mu kami mati, dan kepada-Mu tempat kembali.", 
      count: 1,
      source: "HR. Tirmidzi"
    },
    { 
      id: 5, 
      arabic: "اللَّهُمَّ أَنْتَ رَبِّيْ لاَ إِلَـهَ إِلاَّ أَنْتَ، خَلَقْتَنِيْ وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ...", 
      latin: "Sayyidul Istighfar: Dibaca sore hari malamnya akan mendapat jaminan surga jika meninggal.",
      translation: "Ya Allah, Engkau adalah Rabbku, tiada sembahan yang berhak disembah kecuali Engkau. Engkau-lah yang menciptakanku dan aku hamba-Mu...", 
      count: 1,
      source: "HR. Bukhari"
    },
    {
      id: 6,
      arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
      latin: "Bismillahilladzii laa yadhurru ma'asmihi syai-un fil ardhi wa laa fis samaa-i...",
      translation: "Dengan nama Allah yang bila disebut, segala sesuatu di bumi & langit tidak akan berbahaya...",
      count: 3,
      source: "HR. Abu Dawud"
    },
    {
      id: 7,
      arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
      latin: "A'udzu bikalimaatillaahit taammaati min syarri maa khalaq.",
      translation: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang diciptakan-Nya.",
      count: 3,
      source: "HR. Muslim (Pelindung racun, gigitan serangga, sengatan empedu, dan bahaya lingkungan di sore hari)"
    }
  ]
};

// Help resolver to load corresponding icon component in UI
export const getIconByDoaName = (iconName: string) => {
  switch (iconName) {
    case "Utensils": return Utensils;
    case "Heart": return Heart;
    case "Home": return Home;
    case "Moon": return Moon;
    case "Sun": return Sun;
    case "Star": return Star;
    case "Shield": return Shield;
    case "Map": return Map;
    case "Award": return Award;
    case "BookOpen": return BookOpen;
    case "Stethoscope": return Stethoscope;
    case "Briefcase": return Briefcase;
    case "Eye": return Eye;
    default: return HelpCircle;
  }
};
