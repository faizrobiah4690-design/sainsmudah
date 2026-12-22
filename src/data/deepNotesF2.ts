import type { ChapterDeepNotes } from '../types/science';
import { deepNotesF2Part1 } from './deepNotesF2Part1';
import { deepNotesF2Part2 } from './deepNotesF2Part2';

export const deepNotesF2: Record<string, ChapterDeepNotes> = {
  ...deepNotesF2Part1,
  ...deepNotesF2Part2,
};
