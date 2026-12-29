export type FormLevel = 1 | 2 | 3;

export type LabId =
  | 'density-lab'
  | 'cell-explorer'
  | 'matter-states'
  | 'periodic-table-lab'
  | 'optics-prism'
  | 'food-web-lab'
  | 'ph-lab'
  | 'circuit-lab'
  | 'force-lever'
  | 'heat-transfer-lab'
  | 'sound-wave'
  | 'respiration-sim'
  | 'heart-circulation'
  | 'reactivity-lab'
  | 'thermo-lab'
  | 'transformer-lab';

export type DiagramType =
  | 'cycle'
  | 'compare'
  | 'layers'
  | 'flow'
  | 'scale'
  | 'classify'
  | 'parts';

export interface DiagramNode {
  id: string;
  label: string;
  labelEn: string;
  role: string;
  detail: string;
  example?: string;
  accent?: 'primary' | 'f1' | 'f2' | 'f3' | 'gold' | 'danger';
}

export interface VisualDiagramSpec {
  type: DiagramType;
  title: string;
  titleEn: string;
  subtitle: string;
  nodes: DiagramNode[];
}

export interface KeyTerm {
  bm: string;
  en: string;
  meaning: string;
}

export interface MicroLessonStep {
  id: string;
  title: string;
  titleEn: string;
  analogy: string;
  points: string[];
  keyTerms: KeyTerm[];
  examTip: string;
}

export type QuizTier = 1 | 2 | 3;

export type UasaSection = 'A' | 'B' | 'C';

export interface MatchingPair {
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  tier: QuizTier;
  uasaSection: UasaSection;
  prompt: string;
  promptEn?: string;
  options?: string[];
  correctIndex?: number;
  matchingPairs?: MatchingPair[];
  keywords?: string[];
  modelAnswer?: string;
  hint: string;
  explanation: string;
}

export interface ExamTrap {
  trap: string;
  fix: string;
}

export interface MnemonicItem {
  title: string;
  formula: string;
  meaning: string;
}

export interface Chapter {
  id: string;
  form: FormLevel;
  number: number;
  title: string;
  titleEn: string;
  theme: string;
  summary: string;
  bigIdea: string;
  analogyHook: string;
  labId?: LabId;
  visualDiagram: VisualDiagramSpec;
  lessons: MicroLessonStep[];
  examTraps: ExamTrap[];
  mnemonics: MnemonicItem[];
  questions: QuizQuestion[];
}

export interface ChapterProgress {
  lessonsRead: string[];
  quizAnswers: Record<string, { correct: boolean; attempts: number }>;
  labCompleted: boolean;
  mastery: number;
  lastVisited: string;
  bossCompleted?: boolean;
  bossBestStars?: number;
}

export interface UasaAttempt {
  id: string;
  date: string;
  formFilter: FormLevel | 'all';
  score: number;
  maxScore: number;
  percent: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  weakChapterIds: string[];
}

export type FlashcardConfidence = 'hard' | 'good' | 'easy';

export type FontScale = 'normal' | 'large' | 'xlarge';

export interface AppPreferences {
  dlpMode: boolean;
  theme: 'light' | 'dark';
  selectedForm: FormLevel | 'all';
  fontSize: FontScale;
}

export type ChapterMasteryStatus =
  | 'belum-mula'
  | 'perlu-ulang-kaji'
  | 'sedang-belajar'
  | 'dikuasai';

export interface PbdEstimate {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  label: string;
  description: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  form: FormLevel | 'all';
  progress: UserProgress;
  updatedAt: string;
}

export type GameId =
  | 'super-mario-sains'
  | 'celestial-blaster'
  | 'imun-kubu'
  | 'prisma-lazer'
  | 'alkimia-reaksi'
  | 'cyber-tuas'
  | 'orbit-slingshot';

export type GameDifficulty = 'mudah' | 'sederhana' | 'sukar';

export interface GameLevelProgress {
  bestScore: number;
  bestStars: number;
  completedDifficulties: GameDifficulty[];
  attempts: number;
  lastPlayed: string;
}

export type DailyPaceMinutes = 10 | 15 | 20;

export type ScientistAvatarId =
  | 'atom'
  | 'microscope'
  | 'rocket'
  | 'flask'
  | 'dna'
  | 'crown';

export type ShopItemId =
  | 'streak-freeze'
  | 'hint-pack'
  | 'avatar-microscope'
  | 'avatar-rocket'
  | 'avatar-flask'
  | 'avatar-dna'
  | 'avatar-crown';

export interface ScientistRank {
  id: string;
  title: string;
  minXp: number;
  nextMinXp: number | null;
  badgeTone: 'primary' | 'f2' | 'f3' | 'gold';
}

export interface UserProgress {
  studentName: string;
  xp: number;
  coins: number;
  streakDays: number;
  lastActiveDate: string;
  dailyGoalTarget: number;
  dailyCompletedToday: number;
  dailyDate: string;
  battlesWon: number;
  bestSpeedRunScore: number;
  chapters: Record<string, ChapterProgress>;
  uasaHistory: UasaAttempt[];
  flashcardRatings: Record<string, FlashcardConfidence>;
  diagnosticWeakIds: string[];
  diagnosticCompleted: boolean;
  gameProgress: Record<string, GameLevelProgress>;
  onboardingCompleted: boolean;
  dailyMinutesGoal: DailyPaceMinutes;
  streakFreezes: number;
  hintTokens: number;
  ownedAvatars: ScientistAvatarId[];
  equippedAvatar: ScientistAvatarId;
  /** Bintang penguasaan: diberi bila kemahiran/bab dikuasai, bukan kehadiran. */
  masteryStars?: number;
  /** Bintang usaha: diberi bila pelajar membetulkan kesilapan sendiri. */
  effortStars?: number;
  /** Hari Kamu Hadir Belajar: kumulatif, tidak pernah reset (tiada tekanan streak). */
  daysPresent?: number;
  lastPresentDate?: string;
  foundationSkills?: Partial<Record<'istilah' | 'kps' | 'graf' | 'unit' | 'ayat', { attempts: number; correct: number; corrections: number }>>;
  videoQuickChecks?: Record<string, boolean>;
  rescueMissionsCompleted?: number;
}

export type BadgeCategory = 'asas' | 'makmal' | 'cabaran' | 'uasa';

export interface BadgeDefinition {
  id: string;
  title: string;
  titleEn: string;
  description: string;
  category: BadgeCategory;
}

export interface EarnedBadge extends BadgeDefinition {
  earned: boolean;
  progressText: string;
}

export interface DeepNoteSection {
  title: string;
  titleEn: string;
  explanation: string;
  keyPoints: string[];
  realLifeExample: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface KeyExperimentGuide {
  title: string;
  aim: string;
  materials: string;
  pm: string;
  pb: string;
  pd: string;
  observation: string;
  conclusion: string;
}

export interface WorkedExample {
  title: string;
  question: string;
  steps: string[];
  finalAnswer: string;
  examinerNote: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ClassifyBucket {
  id: string;
  label: string;
}

export interface ClassifyItem {
  id: string;
  text: string;
  bucketId: string;
  reason: string;
}

export interface ClassifySlotData {
  instruction: string;
  buckets: ClassifyBucket[];
  items: ClassifyItem[];
}

export interface ClozeBlank {
  id: string;
  answer: string;
}

export interface ClozeSlotData {
  title: string;
  sentenceParts: string[];
  blanks: ClozeBlank[];
  wordBank: string[];
  explanation: string;
}

export interface MythItem {
  id: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface ChapterDeepNotes {
  chapterId: string;
  detailedSections: DeepNoteSection[];
  comparisonTable: ComparisonTable;
  keyExperiment: KeyExperimentGuide;
  workedExample: WorkedExample;
  quickFaq: FaqItem[];
  classify: ClassifySlotData;
  cloze: ClozeSlotData;
  myths: MythItem[];
}
