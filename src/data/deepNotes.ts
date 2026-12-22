import { deepNotesF1 } from './deepNotesF1';
import { deepNotesF2 } from './deepNotesF2';
import { deepNotesF3 } from './deepNotesF3';
import type { ChapterDeepNotes } from '../types/science';

export const allDeepNotes: Record<string, ChapterDeepNotes> = {
  ...deepNotesF1,
  ...deepNotesF2,
  ...deepNotesF3,
};

export function getDeepNotesByChapterId(chapterId: string): ChapterDeepNotes | undefined {
  return allDeepNotes[chapterId];
}
