import type { Chapter } from '../types/science';
import { form1Part1Chapters } from './form1Part1';
import { form1Part2Chapters } from './form1Part2';

export const form1Chapters: Chapter[] = [
  ...form1Part1Chapters,
  ...form1Part2Chapters,
];
