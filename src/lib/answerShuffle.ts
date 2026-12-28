export interface McqLike {
  id?: string;
  options?: string[];
  correctIndex?: number;
}

function hashSeed(value: string): number {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < value.length; i += 1) {
    const ch = value.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0) * 4294967296 + (h1 >>> 0);
}

export function seededRandom(seed: string): () => number {
  let state = hashSeed(seed) % 4294967296;
  if (state === 0) state = 0x9e3779b9;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

export function createSessionSeed(scope: string): string {
  const cryptoPart =
    typeof globalThis.crypto?.getRandomValues === 'function'
      ? Array.from(globalThis.crypto.getRandomValues(new Uint32Array(2))).join('-')
      : `${Date.now()}-${Math.random()}`;
  return `${scope}:${cryptoPart}`;
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isMcq(question: McqLike): question is Required<Pick<McqLike, 'options' | 'correctIndex'>> & McqLike {
  return (
    Array.isArray(question.options) &&
    question.options.length >= 2 &&
    typeof question.correctIndex === 'number' &&
    question.correctIndex >= 0 &&
    question.correctIndex < question.options.length
  );
}

/**
 * Assign correct-answer positions for a whole set.
 * Greedy balanced allocation with seeded tie-breaking, while penalising
 * repeats, ABAB alternation and ascending/descending letter rhythms.
 */
export function balancedCorrectPositions(
  optionCounts: number[],
  seed: string,
): Array<number | null> {
  const random = seededRandom(`${seed}:positions`);
  const counts = new Map<number, number>();
  const result: Array<number | null> = [];

  for (const optionCount of optionCounts) {
    if (!Number.isInteger(optionCount) || optionCount < 2) {
      result.push(null);
      continue;
    }
    const previous = result.filter((p): p is number => p !== null);
    const last = previous[previous.length - 1];
    const secondLast = previous[previous.length - 2];
    const thirdLast = previous[previous.length - 3];

    let best: number[] = [];
    let bestScore = Number.POSITIVE_INFINITY;
    for (let position = 0; position < optionCount; position += 1) {
      let score = (counts.get(position) ?? 0) * 100 + random() * 17;
      if (position === last) score += 55;
      if (position === last && position === secondLast) score += 500;
      if (position === secondLast && last !== undefined && position !== last) score += 38; // ABAB
      if (
        last !== undefined &&
        secondLast !== undefined &&
        position - last === last - secondLast &&
        position !== last
      ) {
        score += 70; // ABC / CBA rhythm
      }
      if (
        thirdLast !== undefined &&
        secondLast !== undefined &&
        last !== undefined &&
        position === thirdLast &&
        secondLast === last
      ) {
        score += 30;
      }
      if (score < bestScore) {
        bestScore = score;
        best = [position];
      } else if (Math.abs(score - bestScore) < 0.001) {
        best.push(position);
      }
    }
    const chosen = best[Math.floor(random() * best.length)] ?? 0;
    counts.set(chosen, (counts.get(chosen) ?? 0) + 1);
    result.push(chosen);
  }
  return result;
}

export function shuffleMcqOptions<T extends McqLike>(
  question: T,
  seed: string,
  targetCorrectPosition?: number | null,
): T {
  if (!isMcq(question)) return question;
  const correct = question.options[question.correctIndex];
  const distractors = question.options.filter((_, index) => index !== question.correctIndex);
  const random = seededRandom(`${seed}:${question.id ?? question.options.join('|')}:distractors`);
  const mixedDistractors = shuffled(distractors, random);
  const fallbackPosition = Math.floor(
    seededRandom(`${seed}:${question.id ?? correct}:position`)() * question.options.length,
  );
  const correctIndex =
    typeof targetCorrectPosition === 'number' &&
    targetCorrectPosition >= 0 &&
    targetCorrectPosition < question.options.length
      ? targetCorrectPosition
      : fallbackPosition;
  const options = [...mixedDistractors];
  options.splice(correctIndex, 0, correct);
  return { ...question, options, correctIndex };
}

export function balanceMcqQuestions<T extends McqLike>(questions: T[], seed: string): T[] {
  const positions = balancedCorrectPositions(
    questions.map((question) => (isMcq(question) ? question.options.length : 0)),
    seed,
  );
  return questions.map((question, index) =>
    shuffleMcqOptions(question, seed, positions[index]),
  );
}

export function shuffleStringOptions(
  options: string[],
  correctValue: string,
  seed: string,
  targetCorrectPosition?: number | null,
): string[] {
  const correctIndex = options.indexOf(correctValue);
  if (correctIndex < 0) return shuffled(options, seededRandom(seed));
  return shuffleMcqOptions({ id: seed, options, correctIndex }, seed, targetCorrectPosition).options ?? options;
}
