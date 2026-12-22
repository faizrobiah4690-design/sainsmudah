import type { FormLevel, GameDifficulty, GameId, GameLevelProgress } from '../types/science';

export type { FormLevel, GameDifficulty, GameId, GameLevelProgress };

export interface DifficultyConfig {
  id: GameDifficulty;
  label: string;
  speed: number;
  lives: number;
  timeMultiplier: number;
  scoreMultiplier: number;
  hintVisible: boolean;
}

export const DIFFICULTY_CONFIGS: Record<GameDifficulty, DifficultyConfig> = {
  mudah: {
    id: 'mudah',
    label: 'Mudah',
    speed: 0.78,
    lives: 5,
    timeMultiplier: 1.35,
    scoreMultiplier: 1.0,
    hintVisible: true,
  },
  sederhana: {
    id: 'sederhana',
    label: 'Sederhana',
    speed: 1.0,
    lives: 3,
    timeMultiplier: 1.0,
    scoreMultiplier: 1.5,
    hintVisible: true,
  },
  sukar: {
    id: 'sukar',
    label: 'Sukar',
    speed: 1.32,
    lives: 2,
    timeMultiplier: 0.8,
    scoreMultiplier: 2.0,
    hintVisible: false,
  },
};

export interface GameLevelSpec {
  levelNumber: number;
  title: string;
  topic: string;
  chapterIds: string[];
  form: FormLevel;
  scienceBrief: string;
  formulaHint: string;
  scienceTakeaway: string;
  biomeKey: string;
  seed: number;
  targetScore: number;
  waveOrHazardCount: number;
}

export interface GameMetadata {
  id: GameId;
  title: string;
  titleEn: string;
  tagline: string;
  genre: string;
  timingLabel: string;
  featured: boolean;
  controlsHint: string;
  accentVar: string;
  softVar: string;
  levels: GameLevelSpec[];
}

export interface GameRunResult {
  gameId: GameId;
  levelNumber: number;
  difficulty: GameDifficulty;
  score: number;
  stars: number;
  won: boolean;
  correctAnswers: number;
  totalQuestions: number;
}

export interface GameEngineProps {
  game: GameMetadata;
  level: GameLevelSpec;
  difficulty: GameDifficulty;
  dlpMode: boolean;
  onComplete: (result: GameRunResult) => void;
  onExit: () => void;
  onNextLevel?: () => void;
  onSelectLevel?: (levelNumber: number) => void;
  levelProgress?: Record<string, { bestStars: number; completedDifficulties: GameDifficulty[] }>;
  onChangeDifficulty: (d: GameDifficulty) => void;
}

export interface ScienceGateQuestion {
  id: string;
  prompt: string;
  promptEn?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  chapterId: string;
}

export interface ClassificationWave {
  prompt: string;
  correctLabel: string;
  wrongLabel: string;
  correctItems: string[];
  wrongItems: string[];
  explanation: string;
  chapterId: string;
}
