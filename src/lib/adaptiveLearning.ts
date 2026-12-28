import type {
  FormLevel,
  GameDifficulty,
  GameLevelProgress,
  QuizQuestion,
  QuizTier,
} from '../types/science';

export function concreteFormOrFallback(
  form: FormLevel | 'all' | null | undefined,
  fallback: FormLevel = 1,
): FormLevel {
  return form === 1 || form === 2 || form === 3 ? form : fallback;
}

export function recommendedQuizTier(
  questions: QuizQuestion[],
  quizAnswers: Record<string, { correct: boolean; attempts: number }>,
): QuizTier {
  const answered = questions.filter((question) => quizAnswers[question.id]);
  if (answered.length === 0) return 1;

  const correct = answered.filter((question) => quizAnswers[question.id].correct);
  const accuracy = correct.length / answered.length;
  const averageAttempts =
    answered.reduce((sum, question) => sum + Math.max(1, quizAnswers[question.id].attempts), 0) /
    answered.length;
  const tier2Correct = correct.filter((question) => question.tier >= 2).length;

  if (accuracy >= 0.85 && correct.length >= 5 && tier2Correct >= 2 && averageAttempts <= 1.5) {
    return 3;
  }
  if (accuracy >= 0.7 && correct.length >= 3 && averageAttempts <= 2) {
    return 2;
  }
  return 1;
}

export function recommendedGameDifficulty(
  gameProgress: Record<string, GameLevelProgress>,
): GameDifficulty {
  const entries = Object.values(gameProgress);
  const completedEasy = entries.filter((entry) =>
    entry.completedDifficulties.includes('mudah'),
  ).length;
  const completedMedium = entries.filter((entry) =>
    entry.completedDifficulties.includes('sederhana'),
  ).length;
  const totalStars = entries.reduce((sum, entry) => sum + entry.bestStars, 0);
  const totalAttempts = entries.reduce((sum, entry) => sum + entry.attempts, 0);

  if (completedMedium >= 3 && totalStars >= 12) return 'sukar';
  if (completedEasy >= 3 && totalStars >= 6 && totalAttempts > 0) return 'sederhana';
  return 'mudah';
}

export function quizNextStep(isCorrect: boolean, attemptNumber: number): string {
  if (isCorrect) {
    return 'Langkah seterusnya: teruskan soalan berikutnya, kemudian cuba tahap yang lebih mencabar apabila anda yakin.';
  }
  if (attemptNumber <= 1) {
    return 'Langkah seterusnya: baca petunjuk, kenal pasti kata kunci dalam soalan, dan cuba sekali lagi.';
  }
  return 'Langkah seterusnya: baca penjelasan, ulang nota bab ini, dan cuba semula soalan yang sama selepas itu.';
}
