import { allDeepNotes } from '../data/deepNotes';
import { FORMULA_BANK, KPS_SCENARIOS } from '../data/formulas';
import type { Chapter, LabId } from '../types/science';

export interface BotResponse {
  headline: string;
  summary: string;
  analogy?: string;
  formula?: string;
  examTip?: string;
  relatedChapterId?: string;
  relatedChapterLabel?: string;
  relatedLabId?: LabId;
  suggestions: string[];
}

const DEFAULT_SUGGESTIONS = [
  'Beza PM, PB & PD',
  'Formula ketumpatan',
  'Litar bersiri vs selari',
  'Asid vs alkali',
  'Endotermik vs eksotermik',
  'Tips Skor A UASA',
];

const STOPWORDS = new Set([
  'formula',
  'apa',
  'itu',
  'beza',
  'vs',
  'dengan',
  'dan',
  'atau',
  'maksud',
  'contoh',
  'kenapa',
  'mengapa',
  'bagaimana',
  'cara',
  'tips',
  'nota',
  'bab',
  'untuk',
  'dalam',
  'yang',
  'ialah',
  'adalah',
  'semua',
  'penting',
  'cuba',
  'buka',
  'ini',
  'kira',
  'hitung',
  'what',
  'is',
  'how',
  'why',
  'the',
  'of',
  'and',
  'to',
  'in',
]);

function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getSearchTokens(cleanQuery: string): string[] {
  const raw = cleanQuery.split(' ').filter((t) => t.length >= 2);
  const meaningful = raw.filter((t) => !STOPWORDS.has(t));
  return meaningful.length > 0 ? meaningful : raw;
}

export function askSainsBot(query: string, chapters: Chapter[]): BotResponse {
  const clean = normalizeText(query);
  if (!clean) {
    return {
      headline: 'Hai! Saya SainsBot, rakan belajar percuma anda.',
      summary:
        'Tanya apa sahaja topik Sains Tingkatan 1, 2 atau 3, formula pengiraan, pemboleh ubah KPS (PM/PB/PD), atau strategi Skor A UASA.',
      suggestions: DEFAULT_SUGGESTIONS,
    };
  }

  // 1. Senarai Formula Penting T1-T3
  if (
    clean.includes('formula penting') ||
    clean.includes('semua formula') ||
    clean.includes('senarai formula')
  ) {
    return {
      headline: 'Ringkasan Formula Penting Sains KSSM Tingkatan 1 hingga 3',
      summary:
        'Ketumpatan: ρ = m / V | Laju: v = d / t | Hukum Ohm: V = I × R | Kuasa Elektrik: P = V × I | Tenaga Elektrik: E = P × t | Kerja: W = F × s | Kuasa: P = W / t | Tenaga Keupayaan Graviti: Ep = mgh | Tenaga Kinetik: Ek = 1/2 mv² | Momen Daya: M = F × d | Tekanan: P = F / A | Transformer: Vs = Vp × (Ns / Np).',
      formula: 'Gunakan halaman Alatan & Skor A > Kalkulator Formula untuk uji nilai terus.',
      examTip:
        'Sentiasa tukar unit sebelum mengira: jisim Ep/Ek wajib dalam kg, jarak dalam meter (m), kuasa bil TNB dalam kW, dan masa Tenaga Joule dalam saat (s).',
      suggestions: ['Formula ketumpatan', 'Hukum Ohm', 'Beza PM, PB & PD'],
    };
  }

  // 2. Panduan UASA / Skor A
  if (
    clean.includes('uasa') ||
    clean.includes('skor a') ||
    clean.includes('gred a') ||
    clean.includes('markah') ||
    clean.includes('format')
  ) {
    return {
      headline: 'Strategi Skor A Latihan UASA Sains (82% hingga 100%)',
      summary:
        'Kertas UASA Sains Menengah Rendah berjumlah 100 markah (2 jam): Bahagian A (20 soalan objektif, 20m), Bahagian B (5 soalan KPS/pelbagai, 20m), dan Bahagian C (6 soalan struktur/KBAT, 60m). Gred anggaran latihan menggunakan sasaran Gred A (82% ke atas).',
      analogy:
        'Anggap Bahagian A dan B (40 markah) sebagai tapak kukuh yang wajib dikutip penuh, kemudian buru kata kunci pemeriksa dalam Bahagian C untuk melepasi garis 82%.',
      examTip:
        'Sentiasa jawab soalan struktur dengan corak Sebab + Kesan Saintifik. Elakkan jawapan terlalu pendek seperti "kerana lebih besar" tanpa menyebut objek atau pemboleh ubah.',
      suggestions: ['Beza PM, PB & PD', 'Formula penting T1-T3', 'Formula ketumpatan'],
    };
  }

  // 3. Panduan Pemboleh Ubah KPS
  if (
    clean.includes('pemboleh ubah') ||
    clean.includes('kps') ||
    clean.includes('hipotesis') ||
    clean.includes('inferens') ||
    /\bpm\b/.test(clean) ||
    /\bpb\b/.test(clean) ||
    /\bpd\b/.test(clean)
  ) {
    const sample = KPS_SCENARIOS[0];
    return {
      headline: 'Panduan Pantas Pemboleh Ubah KPS (PM, PB & PD)',
      summary:
        '1) Dimanipulasi (PM): perkara yang sengaja diubah atau berbeza sejak awal eksperimen. 2) Bergerak Balas (PB): hasil yang diukur atau diperhatikan di akhir eksperimen. 3) Dimalarkan (PD): perkara yang dikekalkan sama sepanjang eksperimen supaya adil.',
      analogy: `Contoh eksperimen ${sample.title}: PM = ${sample.pm}; PB = ${sample.pb}; PD = ${sample.pd}.`,
      examTip:
        'Formula tulis Hipotesis: "Semakin [bertambah/berkurang] PM, semakin [bertambah/berkurang] PB." Formula tulis Inferens: "[Keputusan PB] berlaku kerana [sebab sains]."',
      relatedChapterId: 'f1-1',
      relatedChapterLabel: 'T1 Bab 1: Penyiasatan Saintifik',
      suggestions: ['Formula ketumpatan', 'Litar bersiri vs selari', 'Tips Skor A UASA'],
    };
  }

  // 4. Padanan Formula Bank
  const tokens = getSearchTokens(clean);
  const asksForFormula =
    clean.includes('formula') || clean.includes('kira') || clean.includes('hitung');
  let bestFormula: (typeof FORMULA_BANK)[number] | null = null;
  let bestFormulaScore = 0;

  for (const f of FORMULA_BANK) {
    const titleHaystack = normalizeText(`${f.title} ${f.titleEn} ${f.resultName}`);
    const bodyHaystack = normalizeText(
      `${f.equation} ${f.workedExample} ${f.variables
        .map((v) => `${v.name} ${v.nameEn} ${v.symbol}`)
        .join(' ')}`,
    );
    let score = 0;
    if (titleHaystack.includes(clean)) score += 12;
    if (bodyHaystack.includes(clean)) score += 8;

    let titleHit = false;
    for (const t of tokens) {
      if (titleHaystack.includes(t)) {
        score += 8;
        titleHit = true;
      }
      if (bodyHaystack.includes(t)) {
        score += 2;
      }
    }
    if (asksForFormula && (titleHit || score > 0)) {
      score += 3;
    }

    if (score > bestFormulaScore) {
      bestFormulaScore = score;
      bestFormula = f;
    }
  }

  // 5. Padanan 32 Bab KSSM
  let bestChapter: Chapter | null = null;
  let bestChapterScore = 0;
  let matchedTermSummary = '';
  let matchedExamTip = '';

  for (const ch of chapters) {
    const deep = allDeepNotes[ch.id];
    const deepText = deep
      ? `${deep.detailedSections.map((s) => `${s.title} ${s.explanation}`).join(' ')} ${deep.quickFaq
          .map((f) => `${f.question} ${f.answer}`)
          .join(' ')} ${deep.keyExperiment.title} ${deep.keyExperiment.conclusion}`
      : '';
    const titleHaystack = normalizeText(`${ch.title} ${ch.titleEn} ${ch.theme}`);
    const bodyHaystack = normalizeText(
      `${ch.bigIdea} ${ch.summary} ${ch.analogyHook} ${ch.lessons
        .map(
          (l) =>
            `${l.title} ${l.titleEn} ${l.points.join(' ')} ${l.keyTerms
              .map((k) => `${k.bm} ${k.en} ${k.meaning}`)
              .join(' ')}`,
        )
        .join(' ')} ${deepText}`,
    );

    let score = 0;
    if (titleHaystack.includes(clean)) score += 20;
    if (bodyHaystack.includes(clean)) score += 12;

    for (const t of tokens) {
      if (titleHaystack.includes(t)) score += 6;
      if (bodyHaystack.includes(t)) score += 2;
    }

    if (score > bestChapterScore) {
      bestChapterScore = score;
      bestChapter = ch;
      matchedTermSummary = '';
      matchedExamTip = '';

      for (const lesson of ch.lessons) {
        const hitTerm = lesson.keyTerms.find((k) => {
          const termText = normalizeText(`${k.bm} ${k.en} ${k.meaning}`);
          return tokens.some((t) => termText.includes(t));
        });
        if (hitTerm) {
          matchedTermSummary = `${hitTerm.bm} (${hitTerm.en}): ${hitTerm.meaning}`;
          matchedExamTip = lesson.examTip;
          break;
        }
      }
      if (!matchedTermSummary && deep) {
        const hitFaq = deep.quickFaq.find((f) => {
          const fq = normalizeText(`${f.question} ${f.answer}`);
          return tokens.some((t) => fq.includes(t));
        });
        if (hitFaq) {
          matchedTermSummary = `${hitFaq.question} ${hitFaq.answer}`;
        }
      }
      if (!matchedExamTip && ch.lessons[0]) {
        matchedExamTip = ch.lessons[0].examTip;
      }
    }
  }

  if (bestFormula && bestFormulaScore >= 4 && (!bestChapter || bestFormulaScore >= bestChapterScore)) {
    const formulaChapter =
      bestChapter ??
      chapters.find((c) => bestFormula!.chapterRef.includes(`T${c.form} Bab ${c.number}`));
    return {
      headline: `Formula: ${bestFormula.title} (${bestFormula.equation})`,
      summary: bestFormula.workedExample,
      formula: `${bestFormula.equation}  |  Unit hasil: ${bestFormula.resultUnit}`,
      examTip: bestFormula.examTip,
      relatedChapterId: formulaChapter?.id,
      relatedChapterLabel: formulaChapter
        ? `Tingkatan ${formulaChapter.form} Bab ${formulaChapter.number}: ${formulaChapter.title}`
        : undefined,
      relatedLabId: formulaChapter?.labId,
      suggestions: ['Beza PM, PB & PD', 'Formula penting T1-T3', 'Tips Skor A UASA'],
    };
  }

  if (bestChapter && bestChapterScore >= 2) {
    const showFormula =
      bestFormula && bestFormulaScore >= 4 ? `${bestFormula.title}: ${bestFormula.equation}` : undefined;
    return {
      headline: `T${bestChapter.form} Bab ${bestChapter.number}: ${bestChapter.title}`,
      summary: matchedTermSummary
        ? `${matchedTermSummary}. ${bestChapter.bigIdea}`
        : `${bestChapter.bigIdea} ${bestChapter.summary}`,
      analogy: bestChapter.analogyHook,
      formula: showFormula,
      examTip: matchedExamTip || bestChapter.examTraps[0]?.fix,
      relatedChapterId: bestChapter.id,
      relatedChapterLabel: `Buka Bab: ${bestChapter.title}`,
      relatedLabId: bestChapter.labId,
      suggestions: [
        'Formula penting T1-T3',
        'Beza PM, PB & PD',
        'Tips Skor A UASA',
      ],
    };
  }

  return {
    headline: 'SainsBot tidak menemui padanan tepat untuk kata kunci itu.',
    summary:
      'Cuba taip kata kunci sains yang lebih khusus seperti "ketumpatan", "sel tumbuhan", "asid", "litar selari", "respirasi", "termokimia", "transformer", atau "pemboleh ubah".',
    suggestions: DEFAULT_SUGGESTIONS,
  };
}
