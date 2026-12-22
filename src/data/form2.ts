import type { Chapter } from '../types/science';
import { form2Part1Chapters } from './form2Part1';
import { form2Part2Chapters } from './form2Part2';

export const form2Chapters: Chapter[] = [
  ...form2Part1Chapters,
  ...form2Part2Chapters,
];
