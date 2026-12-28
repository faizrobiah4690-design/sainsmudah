import { describe, expect, it } from 'vitest';
import {
  balanceMcqQuestions,
  balancedCorrectPositions,
  shuffleMcqOptions,
  shuffleStringOptions,
} from '../src/lib/answerShuffle';
import { HAPTIC_PATTERNS } from '../src/lib/gameFeel';

const makeQuestions = (count: number) =>
  Array.from({ length: count }, (_, i) => {
    // Deliberately biased source data, like the reported B/C rhythm.
    const correctIndex = i % 3 === 0 ? 1 : 2;
    const options = [`Salah A ${i}`, `Salah B ${i}`, `Salah C ${i}`, `Salah D ${i}`];
    options[correctIndex] = `Betul ${i}`;
    return {
      id: `q-${i}`,
      prompt: `Soalan ${i}`,
      options,
      correctIndex,
      hint: `Petunjuk ${i}`,
      explanation: `Penerangan ${i}`,
    };
  });

describe('answer shuffle anti-pattern', () => {
  it('is deterministic for the same session seed and changes across sessions', () => {
    const questions = makeQuestions(24);
    const a = balanceMcqQuestions(questions, 'session-a');
    const b = balanceMcqQuestions(questions, 'session-a');
    const c = balanceMcqQuestions(questions, 'session-b');
    expect(a).toEqual(b);
    expect(a.map((q) => q.correctIndex)).not.toEqual(c.map((q) => q.correctIndex));
  });

  it('balances A/B/C/D positions over a set', () => {
    for (const seed of ['satu', 'dua', 'tiga', 'empat', 'lima']) {
      const positions = balancedCorrectPositions(Array(40).fill(4), seed) as number[];
      const counts = [0, 1, 2, 3].map((p) => positions.filter((x) => x === p).length);
      expect(Math.max(...counts) - Math.min(...counts)).toBeLessThanOrEqual(2);
      expect(counts.every((count) => count >= 8)).toBe(true);
    }
  });

  it('does not produce a fixed letter rhythm', () => {
    for (const seed of ['alpha', 'beta', 'gamma', 'delta', 'epsilon', 'zeta']) {
      const positions = balancedCorrectPositions(Array(32).fill(4), seed) as number[];
      const letters = positions.map((p) => 'ABCD'[p]).join('');
      expect(letters).not.toMatch(/^(ABCD)+$/);
      expect(letters).not.toMatch(/^(AB)+$/);
      expect(letters).not.toMatch(/^(BC)+$/);
      expect(letters).not.toContain('AAAA');
      expect(letters).not.toContain('BBBB');
      expect(letters).not.toContain('CCCC');
      expect(letters).not.toContain('DDDD');
      // No long ascending or descending runs that a student can ride.
      expect(letters).not.toContain('ABCDABCD');
      expect(letters).not.toContain('DCBADCBA');
    }
  });

  it('keeps the correct text, hint and explanation mapped after shuffling', () => {
    const questions = makeQuestions(20);
    const shuffled = balanceMcqQuestions(questions, 'mapping');
    shuffled.forEach((question, index) => {
      expect(question.options[question.correctIndex]).toBe(`Betul ${index}`);
      expect(new Set(question.options)).toEqual(new Set(questions[index].options));
      expect(question.hint).toBe(`Petunjuk ${index}`);
      expect(question.explanation).toBe(`Penerangan ${index}`);
    });
    // Source data is not mutated.
    expect(questions[0].correctIndex).toBe(1);
  });

  it('handles mixed option counts and non-MCQ items', () => {
    const mixed = [
      { id: 'a', options: ['x', 'y', 'z'], correctIndex: 0 },
      { id: 'b', options: ['x', 'y', 'z', 'w'], correctIndex: 3 },
      { id: 'c' },
      { id: 'd', options: ['x', 'y'], correctIndex: 1 },
    ];
    const result = balanceMcqQuestions(mixed, 'mixed');
    expect(result[0].options?.[result[0].correctIndex ?? -1]).toBe('x');
    expect(result[1].options?.[result[1].correctIndex ?? -1]).toBe('w');
    expect(result[2]).toEqual({ id: 'c' });
    expect(result[3].options?.[result[3].correctIndex ?? -1]).toBe('y');
  });

  it('shuffles KPS-style string options around the correct value', () => {
    const options = ['Pemboleh ubah dimanipulasi', 'Pemboleh ubah bergerak balas', 'Pemboleh ubah dimalarkan'];
    const positions = balancedCorrectPositions([3, 3, 3], 'kps-session');
    const shuffled = shuffleStringOptions(options, options[1], 'kps-pb', positions[1]);
    expect(shuffled[positions[1] ?? -1]).toBe(options[1]);
    expect(new Set(shuffled)).toEqual(new Set(options));
  });

  it('single-question shuffle still maps correctly', () => {
    const q = shuffleMcqOptions(makeQuestions(1)[0], 'single', 3);
    expect(q.correctIndex).toBe(3);
    expect(q.options[3]).toBe('Betul 0');
  });
});

describe('game feel haptics', () => {
  it('keeps every vibration pattern short and non-punishing', () => {
    for (const pattern of Object.values(HAPTIC_PATTERNS)) {
      expect(pattern.every((ms) => ms <= 60)).toBe(true);
      expect(pattern.reduce((sum, ms) => sum + ms, 0)).toBeLessThanOrEqual(220);
    }
  });
});
