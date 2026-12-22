import { allChapters } from '../../data';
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

export function getLevelQuestions(level: GameLevelSpec): ScienceGateQuestion[] {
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

  return result;
}

const CLASSIFICATION_WAVES: ClassificationWave[] = [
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
    prompt: 'Pilih PATOGEN berbahaya sahaja!',
    correctLabel: 'Patogen',
    wrongLabel: 'Sel & Pertahanan Imun',
    correctItems: ['Virus', 'Bakteria', 'Kulat', 'Protozoa', 'Vibrio cholerae'],
    wrongItems: ['Antibodi', 'Sel Darah Putih', 'Vaksin', 'Fagosit', 'Kulit'],
    explanation:
      'Patogen ialah mikroorganisma yang menyebabkan penyakit berjangkit, manakala antibodi melawannya.',
    chapterId: 'f2-4',
  },
  {
    prompt: 'Pilih PLANET BERBATU (planet dalam) sahaja!',
    correctLabel: 'Planet Berbatu',
    wrongLabel: 'Planet Gergasi Gas/Ais',
    correctItems: ['Utarid', 'Zuhrah', 'Bumi', 'Marikh'],
    wrongItems: ['Musytari', 'Zuhal', 'Uranus', 'Neptun'],
    explanation:
      'Empat planet dalam (Utarid, Zuhrah, Bumi, Marikh) mempunyai permukaan pepejal berbatu.',
    chapterId: 'f2-12',
  },
  {
    prompt: 'Pilih PLANET GAS & AIS (planet luar) sahaja!',
    correctLabel: 'Planet Luar',
    wrongLabel: 'Planet Berbatu',
    correctItems: ['Musytari', 'Zuhal', 'Uranus', 'Neptun'],
    wrongItems: ['Utarid', 'Zuhrah', 'Bumi', 'Marikh'],
    explanation:
      'Planet luar bersaiz besar, terdiri daripada gas atau ais serta mempunyai gegelang dan banyak bulan.',
    chapterId: 'f2-12',
  },
  {
    prompt: 'Pilih PENGELUAR dalam rantai makanan!',
    correctLabel: 'Pengeluar',
    wrongLabel: 'Pengguna',
    correctItems: ['Pokok Padi', 'Rumput', 'Alga Hijau', 'Fitoplankton', 'Kelapa'],
    wrongItems: ['Belalang', 'Katak', 'Ular', 'Helang', 'Arnab'],
    explanation:
      'Pengeluar ialah organisma autotrof yang boleh membuat makanan sendiri melalui fotosintesis.',
    chapterId: 'f2-2',
  },
  {
    prompt: 'Pilih KONDUKTOR elektrik sahaja!',
    correctLabel: 'Konduktor',
    wrongLabel: 'Penebat',
    correctItems: ['Kuprum', 'Aluminium', 'Besi', 'Grafit', 'Air Garam'],
    wrongItems: ['Getah', 'Plastik', 'Kaca', 'Kayu Kering', 'Polistirena'],
    explanation:
      'Konduktor membenarkan arus elektrik mengalir melaluinya dengan mudah kerana elektron bebas.',
    chapterId: 'f2-7',
  },
  {
    prompt: 'Pilih SUMBER TENAGA BOLEH BAHARU sahaja!',
    correctLabel: 'Boleh Baharu',
    wrongLabel: 'Tidak Boleh Baharu',
    correctItems: ['Suria', 'Angin', 'Hidro', 'Biojisim', 'Geoterma', 'Ombak'],
    wrongItems: ['Petroleum', 'Arang Batu', 'Gas Asli', 'Uranium', 'Diesel'],
    explanation:
      'Tenaga boleh baharu boleh dijana semula secara berterusan dan lebih mesra alam sekitar.',
    chapterId: 'f3-7',
  },
  {
    prompt: 'Pilih LOGAM PALING REAKTIF dalam siri kereaktifan!',
    correctLabel: 'Logam Sangat Reaktif',
    wrongLabel: 'Logam Kurang Reaktif',
    correctItems: ['Kalium', 'Natrium', 'Kalsium', 'Magnesium', 'Aluminium'],
    wrongItems: ['Emas', 'Perak', 'Kuprum', 'Merkuri', 'Platina'],
    explanation:
      'Kalium, natrium dan kalsium bertindak balas cergas dengan oksigen dan air berbanding emas atau perak.',
    chapterId: 'f3-4',
  },
  {
    prompt: 'Pilih ORGANEL KHAS SEL TUMBUHAN sahaja!',
    correctLabel: 'Sel Tumbuhan Khas',
    wrongLabel: 'Sama Pada Sel Haiwan',
    correctItems: ['Dinding Sel', 'Kloroplas', 'Vakuol Besar'],
    wrongItems: ['Nukleus', 'Sitoplasma', 'Mitokondria', 'Membran Sel'],
    explanation:
      'Dinding sel, kloroplas dan vakuol besar membezakan sel tumbuhan daripada sel haiwan (mnemonik D.K.V).',
    chapterId: 'f1-2',
  },
  {
    prompt: 'Pilih NUTRIEN UTAMA pemberi tenaga!',
    correctLabel: 'Sumber Tenaga',
    wrongLabel: 'Bukan Sumber Tenaga',
    correctItems: ['Karbohidrat', 'Lemak', 'Protein'],
    wrongItems: ['Air', 'Pelawas', 'Vitamin C', 'Garam Mineral'],
    explanation:
      'Karbohidrat, lemak dan protein membekalkan tenaga (kalori), manakala vitamin, air dan pelawas tidak.',
    chapterId: 'f2-3',
  },
  {
    prompt: 'Pilih KUANTITI ASAS SI sahaja!',
    correctLabel: 'Kuantiti Asas SI',
    wrongLabel: 'Bukan Asas SI',
    correctItems: ['Panjang (m)', 'Jisim (kg)', 'Masa (s)', 'Suhu (K)', 'Arus (A)'],
    wrongItems: ['Isi Padu (m3)', 'Ketumpatan', 'Laju (m/s)', 'Daya (N)', 'Luas'],
    explanation:
      'Lima kuantiti asas SI ialah Panjang, Jisim, Masa, Suhu dan Arus Elektrik (P.J.M.S.A).',
    chapterId: 'f1-1',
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
