import { describe, expect, it } from 'vitest';
import {
  buildRescueMission,
  checkBuiltAnswer,
  checkNumberAnswer,
  FOUNDATION_CHALLENGES,
  matchBuiltDiagnosticAnswer,
  weakestFoundationSkill,
} from '../src/lib/rescueMission';
import { awardXpAndStreak, createDefaultProgress } from '../src/lib/storage';

describe('SainsMudah rescue mission', () => {
  it('covers istilah, KPS, graf, unit and ayat with two variants each', () => {
    for (const skill of ['istilah', 'kps', 'graf', 'unit', 'ayat'] as const) {
      expect(FOUNDATION_CHALLENGES.filter((c) => c.skill === skill)).toHaveLength(2);
    }
  });

  it('builds a 5-challenge mission, weakest skill first', () => {
    const mission = buildRescueMission(
      {
        istilah: { attempts: 4, correct: 4, corrections: 0 },
        kps: { attempts: 4, correct: 1, corrections: 2 },
        graf: { attempts: 4, correct: 3, corrections: 0 },
        unit: { attempts: 4, correct: 3, corrections: 0 },
        ayat: { attempts: 4, correct: 3, corrections: 0 },
      },
      0,
      'seed-1',
    );
    expect(mission).toHaveLength(5);
    expect(mission[0].skill).toBe('kps');
    expect(new Set(mission.map((c) => c.skill)).size).toBe(5);
  });

  it('unassessed skill is treated as focus, not weak label in data', () => {
    expect(weakestFoundationSkill(undefined)).toBe('istilah');
    expect(weakestFoundationSkill({ istilah: { attempts: 2, correct: 2, corrections: 0 } })).toBe('kps');
  });

  it('shuffled choices keep correct answer text attached', () => {
    for (let i = 0; i < 30; i += 1) {
      const mission = buildRescueMission(undefined, i, `seed-${i}`);
      for (const challenge of mission) {
        if (challenge.kind !== 'choice') continue;
        const original = FOUNDATION_CHALLENGES.find((c) => c.id === challenge.id)!;
        expect(challenge.options![challenge.correctIndex!]).toBe(
          original.options![original.correctIndex!],
        );
        expect([...challenge.options!].sort()).toEqual([...original.options!].sort());
      }
    }
  });

  it('correct positions vary across sessions (no fixed pattern)', () => {
    const positions = new Set<number>();
    for (let i = 0; i < 40; i += 1) {
      const mission = buildRescueMission(undefined, 0, `session-${i}`);
      for (const c of mission) {
        if (c.kind === 'choice') positions.add(c.correctIndex!);
      }
    }
    expect(positions.size).toBeGreaterThanOrEqual(3);
  });

  it('number and built answers check exactly', () => {
    const graf = FOUNDATION_CHALLENGES.find((c) => c.id === 'graf-1')!;
    expect(checkNumberAnswer(graf, '60')).toBe(true);
    expect(checkNumberAnswer(graf, '45')).toBe(false);
    const ayat = FOUNDATION_CHALLENGES.find((c) => c.id === 'ayat-1')!;
    expect(checkBuiltAnswer(ayat, ayat.answerTokens!)).toBe(true);
    expect(checkBuiltAnswer(ayat, [...ayat.answerTokens!].reverse())).toBe(false);
    // Token display order must not already be the answer order.
    expect(ayat.tokens).not.toEqual(ayat.answerTokens);
  });

  it('built diagnostic answer matches unambiguously, outside options is misconception', () => {
    const options = ['Fotosintesis', 'Respirasi', 'Penyejatan', 'Pencernaan'];
    expect(matchBuiltDiagnosticAnswer(options, 'fotosintesis')).toBe(0);
    expect(matchBuiltDiagnosticAnswer(options, 'jawapan fotosintesis')).toBe(0);
    expect(matchBuiltDiagnosticAnswer(options, 'graviti')).toBe(-1);
    expect(matchBuiltDiagnosticAnswer(options, '')).toBe(-1);
  });

  it('days present is cumulative and never resets after a gap', () => {
    const base = { ...createDefaultProgress(), daysPresent: 5, lastPresentDate: '2026-12-20', streakDays: 5, lastActiveDate: '2026-12-20' };
    const afterGap = awardXpAndStreak(base, 10, new Date(2026, 11, 29), 5, true);
    expect(afterGap.daysPresent).toBe(6);
    const sameDay = awardXpAndStreak(afterGap, 10, new Date(2026, 11, 29), 5, true);
    expect(sameDay.daysPresent).toBe(6);
  });
});
