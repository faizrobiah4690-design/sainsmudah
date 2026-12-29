export type FoundationSkillId = 'istilah' | 'kps' | 'graf' | 'unit' | 'ayat';

export interface FoundationSkillState {
  attempts: number;
  correct: number;
  corrections: number;
}

export type FoundationSkillsState = Partial<Record<FoundationSkillId, FoundationSkillState>>;

export interface FoundationChallenge {
  id: string;
  skill: FoundationSkillId;
  skillLabel: string;
  title: string;
  /** Concrete visual chips. Labels never change after a tap. */
  visual: string[];
  prompt: string;
  kind: 'choice' | 'number' | 'build';
  options?: string[];
  correctIndex?: number;
  answerNumber?: number;
  unitLabel?: string;
  tokens?: string[];
  answerTokens?: string[];
  hint: string;
  explanation: string;
}

export const FOUNDATION_SKILLS: Array<{ id: FoundationSkillId; label: string; desc: string }> = [
  { id: 'istilah', label: 'Istilah Bergambar', desc: 'Kenal perkataan sains dari gambar situasi.' },
  { id: 'kps', label: 'Pemboleh Ubah KPS', desc: 'PM, PB dan PD dari situasi konkrit.' },
  { id: 'graf', label: 'Baca Graf & Jadual', desc: 'Baca nilai langkah demi langkah.' },
  { id: 'unit', label: 'Unit & Penukaran', desc: 'Tukar unit dan bina jawapan nombor.' },
  { id: 'ayat', label: 'Bina Ayat Jawapan', desc: 'Susun ayat jawapan berstruktur.' },
];

export const FOUNDATION_CHALLENGES: FoundationChallenge[] = [
  {
    id: 'istilah-1', skill: 'istilah', skillLabel: 'Istilah Bergambar',
    title: 'Daun buat makanan',
    visual: ['Cahaya matahari', 'Daun hijau', 'Air', 'Karbon dioksida', 'Glukosa + oksigen'],
    prompt: 'Proses daun membuat makanan menggunakan cahaya matahari dipanggil apa?',
    kind: 'choice',
    options: ['Respirasi', 'Fotosintesis', 'Penyejatan', 'Pencernaan'],
    correctIndex: 1,
    hint: 'Fikir perkataan foto yang bermaksud cahaya.',
    explanation: 'Fotosintesis ialah proses tumbuhan hijau membuat glukosa menggunakan cahaya, air dan karbon dioksida.',
  },
  {
    id: 'istilah-2', skill: 'istilah', skillLabel: 'Istilah Bergambar',
    title: 'Air jadi wap',
    visual: ['Air dalam cawan', 'Dipanaskan', 'Wap naik ke udara'],
    prompt: 'Perubahan air menjadi wap apabila dipanaskan dipanggil apa?',
    kind: 'choice',
    options: ['Kondensasi', 'Pembekuan', 'Penyejatan', 'Pemejalwapan'],
    correctIndex: 2,
    hint: 'Wap yang naik dari air panas ialah tanda proses ini.',
    explanation: 'Penyejatan ialah perubahan cecair menjadi gas pada permukaan cecair.',
  },
  {
    id: 'kps-1', skill: 'kps', skillLabel: 'Pemboleh Ubah KPS',
    title: 'Eksperimen anak benih',
    visual: ['Kumpulan A: cahaya terang', 'Kumpulan B: gelap', 'Ukur ketinggian anak benih (cm)', 'Air dan tanah sama'],
    prompt: 'Dalam eksperimen ini, apakah pemboleh ubah dimanipulasikan (PM)?',
    kind: 'choice',
    options: ['Ketinggian anak benih', 'Kehadiran cahaya', 'Isi padu air', 'Jenis tanah'],
    correctIndex: 1,
    hint: 'PM ialah perkara yang sengaja diubah oleh penyiasat.',
    explanation: 'Kehadiran cahaya diubah dengan sengaja, jadi ia PM. Ketinggian ialah PB yang diukur.',
  },
  {
    id: 'kps-2', skill: 'kps', skillLabel: 'Pemboleh Ubah KPS',
    title: 'Gula larut dalam air',
    visual: ['Air panas dan air sejuk', 'Gula sama banyak', 'Rekod masa gula larut (saat)'],
    prompt: 'Apakah pemboleh ubah bergerak balas (PB) dalam penyiasatan ini?',
    kind: 'choice',
    options: ['Suhu air', 'Kuantiti gula', 'Masa gula larut', 'Saiz bikar'],
    correctIndex: 2,
    hint: 'PB ialah hasil yang diukur atau diperhatikan.',
    explanation: 'Masa gula larut diukur sebagai hasil, jadi ia PB. Suhu air ialah PM.',
  },
  {
    id: 'graf-1', skill: 'graf', skillLabel: 'Baca Graf & Jadual',
    title: 'Graf suhu air',
    visual: ['Minit 0: 30°C', 'Minit 2: 45°C', 'Minit 4: 60°C', 'Minit 6: 75°C'],
    prompt: 'Berdasarkan jadual, berapakah suhu air pada minit ke-4? Bina jawapan nombor kamu.',
    kind: 'number', answerNumber: 60, unitLabel: '°C',
    hint: 'Cari baris Minit 4 dahulu, kemudian baca suhu di sebelahnya.',
    explanation: 'Pada minit ke-4, suhu yang direkod ialah 60°C.',
  },
  {
    id: 'graf-2', skill: 'graf', skillLabel: 'Baca Graf & Jadual',
    title: 'Pertumbuhan pokok',
    visual: ['Minggu 1: 4 cm', 'Minggu 2: 7 cm', 'Minggu 3: 11 cm', 'Minggu 4: 16 cm'],
    prompt: 'Berapa sentimeter pokok bertambah dari minggu 1 ke minggu 4? Bina jawapan nombor kamu.',
    kind: 'number', answerNumber: 12, unitLabel: 'cm',
    hint: 'Tolak ketinggian minggu 1 daripada ketinggian minggu 4.',
    explanation: '16 cm - 4 cm = 12 cm pertambahan.',
  },
  {
    id: 'unit-1', skill: 'unit', skillLabel: 'Unit & Penukaran',
    title: 'Tukar kilogram ke gram',
    visual: ['1 kg = 1000 g', 'Jisim beg: 2.5 kg'],
    prompt: '2.5 kg bersamaan berapa gram? Bina jawapan nombor kamu.',
    kind: 'number', answerNumber: 2500, unitLabel: 'g',
    hint: 'Darab 2.5 dengan 1000.',
    explanation: '2.5 x 1000 = 2500 g.',
  },
  {
    id: 'unit-2', skill: 'unit', skillLabel: 'Unit & Penukaran',
    title: 'Tukar sentimeter ke meter',
    visual: ['100 cm = 1 m', 'Panjang tali: 350 cm'],
    prompt: '350 cm bersamaan berapa meter? Bina jawapan nombor kamu.',
    kind: 'number', answerNumber: 3.5, unitLabel: 'm',
    hint: 'Bahagi 350 dengan 100.',
    explanation: '350 / 100 = 3.5 m.',
  },
  {
    id: 'ayat-1', skill: 'ayat', skillLabel: 'Bina Ayat Jawapan',
    title: 'Susun ayat pemerhatian',
    visual: ['Eksperimen: anak benih dalam cahaya lebih tinggi'],
    prompt: 'Sentuh perkataan mengikut susunan untuk bina ayat jawapan yang lengkap.',
    kind: 'build',
    tokens: ['lebih tinggi', 'Anak benih', 'kerana menerima cahaya', 'tumbuh'],
    answerTokens: ['Anak benih', 'tumbuh', 'lebih tinggi', 'kerana menerima cahaya'],
    hint: 'Mulakan dengan subjek, kemudian kata kerja, hasil dan sebab.',
    explanation: 'Ayat lengkap: Anak benih tumbuh lebih tinggi kerana menerima cahaya.',
  },
  {
    id: 'ayat-2', skill: 'ayat', skillLabel: 'Bina Ayat Jawapan',
    title: 'Susun ayat kesimpulan',
    visual: ['Air panas: gula larut dalam 20 saat', 'Air sejuk: gula larut dalam 55 saat'],
    prompt: 'Sentuh perkataan mengikut susunan untuk bina ayat kesimpulan.',
    kind: 'build',
    tokens: ['lebih cepat', 'Gula larut', 'dalam air panas', 'berbanding air sejuk'],
    answerTokens: ['Gula larut', 'lebih cepat', 'dalam air panas', 'berbanding air sejuk'],
    hint: 'Mulakan dengan apa yang berlaku, kemudian bandingkan kedua-dua keadaan.',
    explanation: 'Ayat lengkap: Gula larut lebih cepat dalam air panas berbanding air sejuk.',
  },
];

function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/** Shuffle choice options for a session seed; correct answer text follows. */
export function shuffleChallenge(challenge: FoundationChallenge, seed: string): FoundationChallenge {
  if (challenge.kind !== 'choice' || !challenge.options || challenge.correctIndex === undefined) {
    return challenge;
  }
  const rand = seededRandom(`${seed}:${challenge.id}`);
  const order = challenge.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return {
    ...challenge,
    options: order.map((i) => challenge.options![i]),
    correctIndex: order.indexOf(challenge.correctIndex),
  };
}

export function weakestFoundationSkill(state?: FoundationSkillsState): FoundationSkillId {
  let weakest: FoundationSkillId = 'istilah';
  let weakestScore = Number.POSITIVE_INFINITY;
  for (const skill of FOUNDATION_SKILLS) {
    const s = state?.[skill.id];
    // Unassessed skills come first (score -1), then lowest correct rate.
    const score = !s || s.attempts === 0 ? -1 : s.correct / s.attempts;
    if (score < weakestScore) {
      weakestScore = score;
      weakest = skill.id;
    }
  }
  return weakest;
}

/**
 * 3-minute rescue mission: one challenge per foundation skill (5 total),
 * weakest skill first, variant rotates with mission count, choices shuffled
 * per session so correct positions carry no readable pattern.
 */
export function buildRescueMission(
  state: FoundationSkillsState | undefined,
  missionCount: number,
  seed: string,
): FoundationChallenge[] {
  const weakest = weakestFoundationSkill(state);
  const orderedSkills = [
    weakest,
    ...FOUNDATION_SKILLS.map((s) => s.id).filter((id) => id !== weakest),
  ];
  return orderedSkills.map((skillId) => {
    const variants = FOUNDATION_CHALLENGES.filter((c) => c.skill === skillId);
    const challenge = variants[Math.abs(missionCount) % variants.length];
    return shuffleChallenge(challenge, seed);
  });
}

export function checkNumberAnswer(challenge: FoundationChallenge, value: string): boolean {
  if (challenge.answerNumber === undefined) return false;
  const parsed = Number(value.replace(',', '.').trim());
  return Number.isFinite(parsed) && Math.abs(parsed - challenge.answerNumber) < 0.001;
}

export function checkBuiltAnswer(challenge: FoundationChallenge, built: string[]): boolean {
  if (!challenge.answerTokens) return false;
  return built.length === challenge.answerTokens.length
    && built.every((token, i) => token === challenge.answerTokens![i]);
}

/** Build-answer diagnostic helper: typed text matched against options. */
export function matchBuiltDiagnosticAnswer(options: string[], typed: string): number {
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9.]/g, ' ').replace(/\s+/g, ' ').trim();
  const t = norm(typed);
  if (!t) return -1;
  const exact = options.findIndex((o) => norm(o) === t);
  if (exact >= 0) return exact;
  // Accept a typed answer that contains the full option text or is contained by it
  // only when it is unambiguous (exactly one option matches).
  const partial = options
    .map((o, i) => ({ o: norm(o), i }))
    .filter(({ o }) => o.length >= 4 && (t.includes(o) || o.includes(t)));
  return partial.length === 1 ? partial[0].i : -1;
}
