import { describe, expect, it } from 'vitest';
import {
  concreteFormOrFallback,
  quizNextStep,
  recommendedGameDifficulty,
  recommendedQuizTier,
} from '../src/lib/adaptiveLearning';
import type { GameLevelProgress, QuizQuestion } from '../src/types/science';

const question = (id: string, tier: 1 | 2 | 3): QuizQuestion => ({
  id,
  tier,
  uasaSection: tier === 1 ? 'A' : tier === 2 ? 'B' : 'C',
  prompt: id,
  hint: 'petunjuk',
  explanation: 'penjelasan',
});

const gameEntry = (
  completedDifficulties: GameLevelProgress['completedDifficulties'],
  bestStars: number,
): GameLevelProgress => ({
  bestScore: 100,
  bestStars,
  completedDifficulties,
  attempts: 1,
  lastPlayed: '2026-12-29',
});

describe('adaptive learning defaults', () => {
  it('does not let a stored mixed form become a learning default', () => {
    expect(concreteFormOrFallback('all')).toBe(1);
    expect(concreteFormOrFallback('all', 2)).toBe(2);
    expect(concreteFormOrFallback(3)).toBe(3);
  });

  it('starts weak or unassessed learners at quiz tier 1', () => {
    const questions = [question('a', 1), question('b', 2), question('c', 3)];
    expect(recommendedQuizTier(questions, {})).toBe(1);
    expect(
      recommendedQuizTier(questions, {
        a: { correct: false, attempts: 2 },
        b: { correct: true, attempts: 3 },
      }),
    ).toBe(1);
  });

  it('raises quiz tier only with enough accurate evidence', () => {
    const questions = [
      question('a', 1),
      question('b', 1),
      question('c', 1),
      question('d', 2),
      question('e', 2),
      question('f', 3),
    ];
    expect(
      recommendedQuizTier(questions, {
        a: { correct: true, attempts: 1 },
        b: { correct: true, attempts: 1 },
        c: { correct: true, attempts: 1 },
      }),
    ).toBe(2);
    expect(
      recommendedQuizTier(questions, {
        a: { correct: true, attempts: 1 },
        b: { correct: true, attempts: 1 },
        c: { correct: true, attempts: 1 },
        d: { correct: true, attempts: 1 },
        e: { correct: true, attempts: 1 },
      }),
    ).toBe(3);
  });

  it('defaults games to mudah until completion evidence supports harder play', () => {
    expect(recommendedGameDifficulty({})).toBe('mudah');
    expect(
      recommendedGameDifficulty({
        a: gameEntry(['mudah'], 2),
        b: gameEntry(['mudah'], 2),
        c: gameEntry(['mudah'], 2),
      }),
    ).toBe('sederhana');
    expect(
      recommendedGameDifficulty({
        a: gameEntry(['mudah', 'sederhana'], 3),
        b: gameEntry(['mudah', 'sederhana'], 3),
        c: gameEntry(['mudah', 'sederhana'], 3),
        d: gameEntry(['mudah'], 3),
      }),
    ).toBe('sukar');
  });

  it('gives a concrete next step after correct and incorrect answers', () => {
    expect(quizNextStep(true, 1)).toContain('soalan berikutnya');
    expect(quizNextStep(false, 1)).toContain('cuba sekali lagi');
    expect(quizNextStep(false, 2)).toContain('ulang nota');
  });
});
