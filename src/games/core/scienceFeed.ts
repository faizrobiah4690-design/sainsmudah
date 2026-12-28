import { allChapters } from '../../data';
import { balanceMcqQuestions, createSessionSeed } from '../../lib/answerShuffle';
import type { Chapter, QuizQuestion } from '../../types/science';
import type {
  ClassificationWave,
  GameLevelSpec,
  ScienceGateQuestion,
} from '../types';

function toScienceGateQuestion(
  q: QuizQuestion,
  chapterId: string,
): ScienceGateQuestion | null {
  if (!q.options || q.options.length < 3 || q.correctIndex === undefined) {
    return null;
  }
  if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
    return null;
  }
  return {
    id: q.id,
    prompt: q.prompt,
    promptEn: q.promptEn,
    options: q.options,
    correctIndex: q.correctIndex,
    explanation: q.explanation,
    chapterId,
  };
}

function collectQuestionsFromChapters(chapters: Chapter[]): ScienceGateQuestion[] {
  const list: ScienceGateQuestion[] = [];
  for (const chapter of chapters) {
    for (const q of chapter.questions) {
      const converted = toScienceGateQuestion(q, chapter.id);
      if (converted) {
        list.push(converted);
      }
    }
  }
  return list;
}

function seededRotate<T>(items: T[], seed: number): T[] {
  if (items.length <= 1) return items;
  const offset = Math.abs(Math.floor(seed)) % items.length;
  return [...items.slice(offset), ...items.slice(0, offset)];
}

export function getLevelQuestions(
  level: GameLevelSpec,
  sessionSeed: string = createSessionSeed(`game-${level.form}-${level.levelNumber}`),
): ScienceGateQuestion[] {
  const targetChapterSet = new Set(level.chapterIds);
  const directChapters = allChapters.filter((ch) => targetChapterSet.has(ch.id));
  const formChapters = allChapters.filter(
    (ch) => ch.form === level.form && !targetChapterSet.has(ch.id),
  );
  const otherChapters = allChapters.filter(
    (ch) => ch.form !== level.form && !targetChapterSet.has(ch.id),
  );

  const seenIds = new Set<string>();
  const result: ScienceGateQuestion[] = [];

  const appendUnique = (pool: ScienceGateQuestion[]) => {
    for (const q of seededRotate(pool, level.seed)) {
      if (seenIds.has(q.id)) continue;
      seenIds.add(q.id);
      result.push(q);
    }
  };

  appendUnique(collectQuestionsFromChapters(directChapters));
  if (result.length < 4) {
    appendUnique(collectQuestionsFromChapters(formChapters));
  }
  if (result.length < 4) {
    appendUnique(collectQuestionsFromChapters(otherChapters));
  }

  return balanceMcqQuestions(result, sessionSeed);
}

const CLASSIFICATION_WAVES: ClassificationWave[] = [
  // Tingkatan 1 (f1-1 .. f1-9)
  {
    prompt: 'Pilih KUANTITI ASAS SI sahaja!',
    correctLabel: 'Kuantiti Asas SI',
    wrongLabel: 'Kuantiti Terbitan',
    correctItems: ['Panjang (m)', 'Jisim (kg)', 'Masa (s)', 'Suhu (K)', 'Arus (A)'],
    wrongItems: ['Isi Padu (m3)', 'Ketumpatan', 'Laju (m/s)', 'Daya (N)', 'Luas (m2)'],
    explanation:
      'Lima kuantiti asas SI ialah Panjang, Jisim, Masa, Suhu dan Arus Elektrik (mnemonik P.J.M.S.A).',
    chapterId: 'f1-1',
  },
  {
    prompt: 'Pilih ORGANEL KHAS SEL TUMBUHAN sahaja!',
    correctLabel: 'Sel Tumbuhan Khas',
    wrongLabel: 'Sama Pada Haiwan',
    correctItems: ['Dinding Sel', 'Kloroplas', 'Vakuol Besar', 'Klorofil Hijau'],
    wrongItems: ['Nukleus', 'Sitoplasma', 'Mitokondria', 'Membran Sel'],
    explanation:
      'Dinding sel, kloroplas (mengandungi klorofil) dan vakuol besar membezakan sel tumbuhan daripada sel haiwan.',
    chapterId: 'f1-2',
  },
  {
    prompt: 'Pilih gerak balas badan ketika SUHU PERSEKITARAN PANAS!',
    correctLabel: 'Kawalan Ketika Panas',
    wrongLabel: 'Kawalan Ketika Sejuk',
    correctItems: ['Berpeluh', 'Salur Darah Mengembang', 'Bulu Roma Rebah', 'Kadar Metabolisme Turun'],
    wrongItems: ['Menggigil', 'Salur Darah Mengecut', 'Bulu Roma Tegak', 'Kurang Berpeluh'],
    explanation:
      'Semasa panas, badan berpeluh dan salur darah mengembang (vasodilatasi) untuk membebaskan haba berlebihan.',
    chapterId: 'f1-3',
  },
  {
    prompt: 'Pilih contoh PEMBIAKAN ASEKS sahaja!',
    correctLabel: 'Pembiakan Aseks',
    wrongLabel: 'Pembiakan Seks',
    correctItems: ['Belahan Dedua', 'Pertunasan', 'Pembentukan Spora', 'Pembiakan Vegetatif'],
    wrongItems: ['Persenyawaan Dalam', 'Pendebungaan Bunga', 'Percantuman Gamet', 'Zigot Terbentuk'],
    explanation:
      'Pembiakan aseks hanya melibatkan satu induk tanpa percantuman gamet, menghasilkan anak yang seiras secara genetik.',
    chapterId: 'f1-4',
  },
  {
    prompt: 'Pilih proses yang MENYERAP HABA semasa perubahan jirim!',
    correctLabel: 'Serap Haba',
    wrongLabel: 'Bebas Haba',
    correctItems: ['Peleburan', 'Pendidihan', 'Penyejatan', 'Pemejalwapan Gas'],
    wrongItems: ['Pembekuan', 'Kondensasi', 'Pengendapan', 'Ais Terbentuk'],
    explanation:
      'Peleburan, pendidihan dan penyejatan menyerap haba supaya zarah dapat mengatasi daya tarikan dan bergerak lebih bebas.',
    chapterId: 'f1-5',
  },
  {
    prompt: 'Pilih unsur LOGAM sahaja!',
    correctLabel: 'Logam',
    wrongLabel: 'Bukan Logam',
    correctItems: ['Besi', 'Kuprum', 'Aluminium', 'Zink', 'Emas', 'Perak'],
    wrongItems: ['Sulfur', 'Karbon', 'Oksigen', 'Nitrogen', 'Klorin', 'Iodin'],
    explanation:
      'Logam berkilau, mulur, boleh ditempa serta merupakan konduktor elektrik dan haba yang baik.',
    chapterId: 'f1-6',
  },
  {
    prompt: 'Pilih unsur BUKAN LOGAM sahaja!',
    correctLabel: 'Bukan Logam',
    wrongLabel: 'Logam',
    correctItems: ['Sulfur', 'Fosforus', 'Oksigen', 'Neon', 'Klorin', 'Karbon'],
    wrongItems: ['Plumbum', 'Timah', 'Magnesium', 'Natrium', 'Kuprum', 'Besi'],
    explanation:
      'Bukan logam berpermukaan pudar, rapuh dan biasanya menjadi penebat elektrik (kecuali grafit).',
    chapterId: 'f1-6',
  },
  {
    prompt: 'Pilih SYARAT atau KOMPONEN SEGI TIGA API dan GAS PENYOKONG!',
    correctLabel: 'Gas Pembakaran / Pencemar',
    wrongLabel: 'Gas Memadam Api',
    correctItems: ['Oksigen', 'Haba Tinggi', 'Bahan Api', 'Udara Kaya O2'],
    wrongItems: ['Karbon Dioksida', 'Buih Kalis O2', 'Selimut Api', 'Serbuk Kering'],
    explanation:
      'Pembakaran memerlukan tiga syarat serentak iaitu bahan api, oksigen dan haba (Segi Tiga Api).',
    chapterId: 'f1-7',
  },
  {
    prompt: 'Pilih ciri imej bagi CERMIN SATAH sahaja!',
    correctLabel: 'Cermin Satah',
    wrongLabel: 'Bukan Cermin Satah',
    correctItems: ['Maya', 'Tegak', 'Songsang Sisi', 'Sama Saiz'],
    wrongItems: ['Imej Nyata', 'Imej Songsang', 'Imej Membesar', 'Imej Mengecil'],
    explanation:
      'Imej pada cermin satah sentiasa maya, tegak, songsang sisi, sama saiz dan jarak imej sama dengan jarak objek.',
    chapterId: 'f1-8',
  },
  {
    prompt: 'Pilih PROSES ENDOGEN (tenaga dari dalam Bumi)!',
    correctLabel: 'Proses Endogen',
    wrongLabel: 'Proses Eksogen',
    correctItems: ['Letusan Gunung Berapi', 'Gempa Bumi', 'Pergerakan Plat Tektonik', 'Aktiviti Magma'],
    wrongItems: ['Luluhawa Hujan', 'Hakisan Ombak', 'Pengangkutan Angin', 'Susutan Jisim'],
    explanation:
      'Proses endogen berpunca dari tenaga dalaman Bumi seperti aktiviti magma dan tektonik, manakala eksogen berlaku di permukaan.',
    chapterId: 'f1-9',
  },

  // Tingkatan 2 (f2-1 .. f2-13)
  {
    prompt: 'Pilih haiwan VERTEBRATA (bertulang belakang) sahaja!',
    correctLabel: 'Vertebrata',
    wrongLabel: 'Invertebrata',
    correctItems: ['Kelawar', 'Ikan Paus', 'Katak', 'Penyu', 'Helang'],
    wrongItems: ['Siput', 'Lipas', 'Ubur-ubur', 'Cacing Tanah', 'Bintang Laut'],
    explanation:
      'Vertebrata mempunyai tulang belakang termasuk mamalia (seperti kelawar dan paus), ikan, amfibia, reptilia dan burung.',
    chapterId: 'f2-1',
  },
  {
    prompt: 'Pilih PENGELUAR dalam rantai makanan!',
    correctLabel: 'Pengeluar',
    wrongLabel: 'Pengguna',
    correctItems: ['Pokok Padi', 'Rumput', 'Alga Hijau', 'Fitoplankton', 'Kelapa'],
    wrongItems: ['Belalang', 'Katak', 'Ular', 'Helang', 'Arnab'],
    explanation:
      'Pengeluar ialah organisma autotrof yang boleh membuat makanan sendiri melalui proses fotosintesis.',
    chapterId: 'f2-2',
  },
  {
    prompt: 'Pilih NUTRIEN UTAMA pemberi tenaga!',
    correctLabel: 'Sumber Tenaga',
    wrongLabel: 'Bukan Sumber Tenaga',
    correctItems: ['Karbohidrat', 'Lemak', 'Protein', 'Glukosa'],
    wrongItems: ['Air', 'Pelawas', 'Vitamin C', 'Garam Mineral'],
    explanation:
      'Karbohidrat, lemak dan protein membekalkan tenaga (kalori), manakala vitamin, air, mineral dan pelawas tidak.',
    chapterId: 'f2-3',
  },
  {
    prompt: 'Pilih PATOGEN berbahaya sahaja!',
    correctLabel: 'Patogen',
    wrongLabel: 'Pertahanan Imun',
    correctItems: ['Virus', 'Bakteria', 'Kulat', 'Protozoa', 'Vibrio cholerae'],
    wrongItems: ['Antibodi', 'Sel Darah Putih', 'Vaksin', 'Fagosit', 'Kulit'],
    explanation:
      'Patogen ialah mikroorganisma yang menyebabkan penyakit berjangkit, manakala antibodi dan fagosit melawannya.',
    chapterId: 'f2-4',
  },
  {
    prompt: 'Pilih kaedah PEMBERSIHAN AIR yang MEMBUNUH MIKROORGANISMA!',
    correctLabel: 'Bunuh Mikroorganisma',
    wrongLabel: 'Asing Pepejal Sahaja',
    correctItems: ['Pendidihan', 'Pengklorinan', 'Penyulingan', 'Sinaran UV'],
    wrongItems: ['Penurasan Pasir', 'Pengenapan Lumpur', 'Penapisan Kain', 'Pengayakkan'],
    explanation:
      'Pendidihan, pengklorinan dan penyulingan memusnahkan mikroorganisma berbahaya, sedangkan penurasan hanya menyingkir bahan terampai.',
    chapterId: 'f2-5',
  },
  {
    prompt: 'Pilih bahan ASID sahaja (pH < 7)!',
    correctLabel: 'Asid (pH < 7)',
    wrongLabel: 'Alkali (pH > 7)',
    correctItems: ['Cuka', 'Jus Lemon', 'Asid Hidroklorik', 'Asid Sulfurik', 'Asid Sitrik'],
    wrongItems: ['Sabun', 'Air Kapur', 'Ubat Gigi', 'Natrium Hidroksida', 'Ammonia'],
    explanation:
      'Asid mempunyai pH kurang daripada 7, rasa masam dan menukarkan kertas litmus biru menjadi merah.',
    chapterId: 'f2-6',
  },
  {
    prompt: 'Pilih bahan ALKALI sahaja (pH > 7)!',
    correctLabel: 'Alkali (pH > 7)',
    wrongLabel: 'Asid (pH < 7)',
    correctItems: ['Sabun', 'Air Kapur', 'Detergen', 'Kalium Hidroksida', 'Ammonia'],
    wrongItems: ['Cuka', 'Jus Limau', 'Asid Nitrik', 'Asid Etanoik', 'Asid Laktik'],
    explanation:
      'Alkali mempunyai pH lebih daripada 7, berasa licin dan menukarkan kertas litmus merah menjadi biru.',
    chapterId: 'f2-6',
  },
  {
    prompt: 'Pilih KONDUKTOR elektrik sahaja!',
    correctLabel: 'Konduktor',
    wrongLabel: 'Penebat',
    correctItems: ['Kuprum', 'Aluminium', 'Besi', 'Grafit', 'Air Garam'],
    wrongItems: ['Getah', 'Plastik', 'Kaca', 'Kayu Kering', 'Polistirena'],
    explanation:
      'Konduktor membenarkan arus elektrik mengalir melaluinya dengan mudah kerana kehadiran pembawa cas bebas.',
    chapterId: 'f2-7',
  },
  {
    prompt: 'Pilih contoh DAYA BUKAN SENTUH sahaja!',
    correctLabel: 'Daya Bukan Sentuh',
    wrongLabel: 'Daya Sentuh',
    correctItems: ['Daya Graviti', 'Daya Magnet', 'Daya Elektrostatik', 'Tarikan Kutub'],
    wrongItems: ['Daya Geseran', 'Daya Apungan', 'Daya Normal', 'Daya Tolakan Otot'],
    explanation:
      'Daya graviti, magnet dan elektrostatik bertindak tanpa sentuhan fizikal antara dua jasad.',
    chapterId: 'f2-8',
  },
  {
    prompt: 'Pilih permukaan PENYERAP dan PEMANCAR HABA yang baik!',
    correctLabel: 'Penyerap Haba Baik',
    wrongLabel: 'Pemantul Haba Baik',
    correctItems: ['Hitam Pudar', 'Permukaan Gelap', 'Kelabu Kusam', 'Hitam Kasar'],
    wrongItems: ['Putih Berkilat', 'Perak Licin', 'Kerajang Aluminium', 'Cermin Logam'],
    explanation:
      'Permukaan gelap dan pudar menyerap serta memancarkan haba sinaran paling baik berbanding permukaan putih berkilat.',
    chapterId: 'f2-9',
  },
  {
    prompt: 'Pilih ciri gelombang bunyi yang LANGSING (FREKUENSI TINGGI)!',
    correctLabel: 'Frekuensi Tinggi',
    wrongLabel: 'Frekuensi Rendah',
    correctItems: ['Wisel Pengadil', 'Kicauan Burung', 'Siren Kecemasan', 'Ultrabunyi Sonar'],
    wrongItems: ['Gendang Bes', 'Guruh Jauh', 'Hon Kapal', 'Suara Garau'],
    explanation:
      'Frekuensi tinggi menghasilkan gelombang lebih rapat pada osiloskop dan bunyi yang langsing (nada tinggi).',
    chapterId: 'f2-10',
  },
  {
    prompt: 'Pilih ciri BINTANG PALING PANAS (suhu tinggi)!',
    correctLabel: 'Bintang Panas',
    wrongLabel: 'Bintang Sejuk',
    correctItems: ['Warna Biru', 'Putih Kebiruan', 'Bintang Rigel', 'Suhu > 10 000 K'],
    wrongItems: ['Warna Merah', 'Jingga Malap', 'Betelgeuse', 'Suhu < 4 000 K'],
    explanation:
      'Bintang paling panas memancarkan cahaya biru atau putih kebiruan, manakala bintang lebih sejuk berwarna merah atau jingga.',
    chapterId: 'f2-11',
  },
  {
    prompt: 'Pilih PLANET BERBATU (planet dalam) sahaja!',
    correctLabel: 'Planet Berbatu',
    wrongLabel: 'Planet Gergasi Gas/Ais',
    correctItems: ['Utarid', 'Zuhrah', 'Bumi', 'Marikh'],
    wrongItems: ['Musytari', 'Zuhal', 'Uranus', 'Neptun'],
    explanation:
      'Empat planet dalam (Utarid, Zuhrah, Bumi, Marikh) mempunyai permukaan pepejal berbatu dan orbit lebih pendek.',
    chapterId: 'f2-12',
  },
  {
    prompt: 'Pilih PLANET GAS dan AIS (planet luar) sahaja!',
    correctLabel: 'Planet Luar',
    wrongLabel: 'Planet Berbatu',
    correctItems: ['Musytari', 'Zuhal', 'Uranus', 'Neptun'],
    wrongItems: ['Utarid', 'Zuhrah', 'Bumi', 'Marikh'],
    explanation:
      'Planet luar bersaiz besar, terdiri daripada gas atau ais serta mempunyai gegelang dan banyak bulan.',
    chapterId: 'f2-12',
  },
  {
    prompt: 'Pilih jasad atau fakta tepat tentang KOMET dan ASTEROID!',
    correctLabel: 'Meteor / Komet Tepat',
    wrongLabel: 'Pernyataan Salah',
    correctItems: ['Meteor Terbakar di Udara', 'Meteorit Sampai Tanah', 'Ekor Komet Jauhi Matahari', 'Asteroid Antara Marikh-Musytari'],
    wrongItems: ['Komet Terdiri Logam Sahaja', 'Meteoroid di Atas Tanah', 'Ekor Komet Ikut Arah Gerak', 'Meteorit di Angkasa'],
    explanation:
      'Meteoroid terapung di angkasa, menjadi meteor apabila terbakar di atmosfera dan disebut meteorit jika menghentam permukaan Bumi.',
    chapterId: 'f2-13',
  },

  // Tingkatan 3 (f3-1 .. f3-10)
  {
    prompt: 'Pilih contoh TINDAKAN LUAR KAWAL (involuntari)!',
    correctLabel: 'Luar Kawal',
    wrongLabel: 'Terkawal',
    correctItems: ['Denyutan Jantung', 'Peristalsis Usus', 'Pengecutan Anak Mata', 'Tarik Tangan Refleks'],
    wrongItems: ['Menulis Nota', 'Menendang Bola', 'Berjalan Laju', 'Melukis Graf'],
    explanation:
      'Tindakan luar kawal dikawal oleh medula oblongata atau saraf tunjang (refleks) secara automatik tanpa kehendak kita.',
    chapterId: 'f3-1',
  },
  {
    prompt: 'Pilih BAHAN BERBAHAYA dalam asap rokok!',
    correctLabel: 'Racun Asap Rokok',
    wrongLabel: 'Gas Udara Bersih',
    correctItems: ['Tar Rokok', 'Nikotin', 'Karbon Monoksida', 'Karsinogen'],
    wrongItems: ['Oksigen Tulen', 'Nitrogen Stabil', 'Wap Air', 'Gas Argon'],
    explanation:
      'Tar menyebabkan kanser paru-paru, nikotin menyebabkan ketagihan, manakala karbon monoksida mengurangkan pengangkutan oksigen.',
    chapterId: 'f3-2',
  },
  {
    prompt: 'Pilih struktur pengangkut dalam sistem PEREDARAN dan XILEM!',
    correctLabel: 'Salur Darah / Air',
    wrongLabel: 'Bukan Pengangkut Darah',
    correctItems: ['Arteri', 'Vena', 'Kapilari Darah', 'Aorta'],
    wrongItems: ['Trakea', 'Bronkiol', 'Alveolus', 'Stoma Daun'],
    explanation:
      'Arteri membawa darah keluar dari jantung, vena membawa darah kembali ke jantung dan kapilari menjadi tapak pertukaran bahan.',
    chapterId: 'f3-3',
  },
  {
    prompt: 'Pilih LOGAM PALING REAKTIF dalam siri kereaktifan!',
    correctLabel: 'Logam Sangat Reaktif',
    wrongLabel: 'Logam Kurang Reaktif',
    correctItems: ['Kalium', 'Natrium', 'Kalsium', 'Magnesium', 'Aluminium'],
    wrongItems: ['Emas', 'Perak', 'Kuprum', 'Merkuri', 'Platina'],
    explanation:
      'Kalium, natrium dan kalsium bertindak balas cergas dengan oksigen dan air berbanding emas atau perak yang lengai.',
    chapterId: 'f3-4',
  },
  {
    prompt: 'Pilih tindak balas EKSOTERMIK (membebaskan haba)!',
    correctLabel: 'Eksotermik',
    wrongLabel: 'Endotermik',
    correctItems: ['Pembakaran', 'Respirasi Sel', 'Peneutralan', 'Pengaratan Besi', 'Pembekuan'],
    wrongItems: ['Fotosintesis', 'Peleburan Ais', 'Pendidihan Air', 'Penguraian Haba', 'Penyejatan'],
    explanation:
      'Tindak balas eksotermik membebaskan haba ke persekitaran sehingga bacaan termometer meningkat.',
    chapterId: 'f3-5',
  },
  {
    prompt: 'Pilih tindak balas ENDOTERMIK (menyerap haba)!',
    correctLabel: 'Endotermik',
    wrongLabel: 'Eksotermik',
    correctItems: ['Fotosintesis', 'Peleburan Ais', 'Penyejatan Air', 'Melarut Ammonium Nitrat'],
    wrongItems: ['Pembakaran', 'Peneutralan', 'Respirasi', 'Pembekuan Air', 'Kondensasi'],
    explanation:
      'Tindak balas endotermik menyerap haba dari persekitaran sehingga suhu sekeliling menurun.',
    chapterId: 'f3-5',
  },
  {
    prompt: 'Pilih SUMBER TENAGA BOLEH BAHARU sahaja!',
    correctLabel: 'Boleh Baharu',
    wrongLabel: 'Tidak Boleh Baharu',
    correctItems: ['Suria', 'Angin', 'Hidro', 'Biojisim', 'Geoterma', 'Ombak'],
    wrongItems: ['Petroleum', 'Arang Batu', 'Gas Asli', 'Uranium', 'Diesel'],
    explanation:
      'Tenaga boleh baharu boleh dijana semula secara berterusan dan lebih mesra alam sekitar berbanding bahan api fosil.',
    chapterId: 'f3-6',
  },
  {
    prompt: 'Pilih situasi di mana KERJA SAINS DILAKUKAN (W = F x s)!',
    correctLabel: 'Ada Kerja (W > 0)',
    wrongLabel: 'Tiada Kerja (W = 0)',
    correctItems: ['Mengangkat Kotak', 'Menolak Troli', 'Menaiki Tangga', 'Menarik Meja'],
    wrongItems: ['Menolak Dinding Kukuh', 'Memegang Beg Diam', 'Membawa Buku Mendatar', 'Duduk Membaca'],
    explanation:
      'Kerja dilakukan apabila daya menyebabkan objek bergerak mengikut arah daya tersebut (s > 0).',
    chapterId: 'f3-7',
  },
  {
    prompt: 'Pilih contoh SINARAN MENGION (tenaga tinggi)!',
    correctLabel: 'Sinaran Mengion',
    wrongLabel: 'Bukan Mengion',
    correctItems: ['Sinar Alfa', 'Sinar Beta', 'Sinar Gama', 'Sinar-X'],
    wrongItems: ['Gelombang Radio', 'Cahaya Nampak', 'Inframerah', 'Gelombang Mikro'],
    explanation:
      'Sinaran alfa, beta, gama dan sinar-X mempunyai tenaga cukup tinggi untuk menyingkirkan elektron daripada atom.',
    chapterId: 'f3-8',
  },
  {
    prompt: 'Pilih fenomena di PERMUKAAN dan ATMOSFERA MATAHARI!',
    correctLabel: 'Fenomena Matahari',
    wrongLabel: 'Fenomena Bumi',
    correctItems: ['Tompok Matahari', 'Nyalaan Suria', 'Prominen', 'Lentingan Jisim Korona'],
    wrongItems: ['Aurora Borealis', 'Magnetosfera Bumi', 'Gempa Bumi', 'Ribut Petir'],
    explanation:
      'Tompok matahari, nyalaan suria dan prominen berlaku pada atmosfera Matahari dan boleh mempengaruhi cuaca angkasa lepas.',
    chapterId: 'f3-9',
  },
  {
    prompt: 'Pilih fakta tepat tentang PENEROKAAN ANGKASA dan REMOTE SENSING!',
    correctLabel: 'Teknologi Angkasa',
    wrongLabel: 'Bukan Aplikasi Angkasa',
    correctItems: ['Model Heliosentrik Kepler', 'Satelit Cuaca', 'Kuar Angkasa', 'Penderiaan Jauh Hutan'],
    wrongItems: ['Model Geosentrik Kekal', 'Mikroskop Cahaya', 'Termometer Raksa', 'Stetoskop Doktor'],
    explanation:
      'Penerokaan angkasa menggunakan teleskop, roket, satelit dan kuar angkasa untuk mengkaji alam semesta serta memantau Bumi.',
    chapterId: 'f3-10',
  },
];

export function getClassificationWave(
  level: GameLevelSpec,
  waveIndex = 0,
): ClassificationWave {
  const directMatches = CLASSIFICATION_WAVES.filter((wave) =>
    level.chapterIds.includes(wave.chapterId),
  );
  const pool = directMatches.length > 0 ? directMatches : CLASSIFICATION_WAVES;
  const idx = Math.abs(Math.floor(level.seed + waveIndex)) % pool.length;
  return pool[idx];
}
