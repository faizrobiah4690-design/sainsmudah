import type { Chapter } from '../types/science';
import { form3Part1Chapters } from './form3Part1';
import { form3Part2Chapters } from './form3Part2';

export const form3Chapters: Chapter[] = [
  ...form3Part1Chapters,
  ...form3Part2Chapters,
];
