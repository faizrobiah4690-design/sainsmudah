import type { Chapter, FormLevel } from '../types/science';
import { form1Chapters } from './form1';
import { form2Chapters } from './form2';
import { form3Chapters } from './form3';

export { form1Chapters, form2Chapters, form3Chapters };

export const allChapters: Chapter[] = [
  ...form1Chapters,
  ...form2Chapters,
  ...form3Chapters,
];

export function getChapterById(id: string): Chapter | undefined {
  return allChapters.find((chapter) => chapter.id === id);
}

export function getChaptersByForm(form: FormLevel): Chapter[] {
  return allChapters.filter((chapter) => chapter.form === form);
}
