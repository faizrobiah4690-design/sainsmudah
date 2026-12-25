import type { FormLevel } from '../types/science';

export interface FeaturedHomeBrollItem {
  chapterId: string;
  form: FormLevel;
  chapterNumber: number;
  videoUrl: string;
  posterUrl: string;
  title: string;
  learningTakeaway: string;
  license: string;
  sourceUrl: string;
}

export const FEATURED_HOME_BROLL: readonly FeaturedHomeBrollItem[] = [
  {
    chapterId: 'f1-9',
    form: 1,
    chapterNumber: 9,
    videoUrl:
      'https://images-assets.nasa.gov/video/GSFC_20130516_OSIRIS-REx_m10793_Overview/GSFC_20130516_OSIRIS-REx_m10793_Overview~mobile.mp4',
    posterUrl:
      'https://images-assets.nasa.gov/video/GSFC_20130516_OSIRIS-REx_m10793_Overview/GSFC_20130516_OSIRIS-REx_m10793_Overview~thumb.jpg',
    title: 'Bumi & Atmosfera dari Angkasa (NASA)',
    learningTakeaway:
      'Pemandangan Bumi dan atmosfera dari angkasa membantu pelajar membayangkan lapisan atmosfera serta perlindungan geobencana.',
    license: 'Public Domain (NASA)',
    sourceUrl: 'https://images.nasa.gov/details/GSFC_20130516_OSIRIS-REx_m10793_Overview',
  },
  {
    chapterId: 'f2-12',
    form: 2,
    chapterNumber: 12,
    videoUrl:
      'https://images-assets.nasa.gov/video/GSFC_20170912_Cassini_m12709_CIRS_Long/GSFC_20170912_Cassini_m12709_CIRS_Long~mobile.mp4',
    posterUrl:
      'https://images-assets.nasa.gov/video/GSFC_20170912_Cassini_m12709_CIRS_Long/GSFC_20170912_Cassini_m12709_CIRS_Long~thumb.jpg',
    title: 'Planet Zuhal & Gelangnya dalam Sistem Suria',
    learningTakeaway:
      'Cerapan kapal angkasa Cassini ke atas Zuhal menunjukkan suhu atmosfera dan gelang planet gergasi Sistem Suria.',
    license: 'Public Domain (NASA)',
    sourceUrl: 'https://images.nasa.gov/details/GSFC_20170912_Cassini_m12709_CIRS_Long',
  },
  {
    chapterId: 'f3-9',
    form: 3,
    chapterNumber: 9,
    videoUrl:
      'https://images-assets.nasa.gov/video/GSFC_20160426_SDO_m12224_SolarFlare_4K/GSFC_20160426_SDO_m12224_SolarFlare_4K~mobile.mp4',
    posterUrl:
      'https://images-assets.nasa.gov/video/GSFC_20160426_SDO_m12224_SolarFlare_4K/GSFC_20160426_SDO_m12224_SolarFlare_4K~thumb.jpg',
    title: 'Nyala Suria & Cuaca Angkasa Lepas',
    learningTakeaway:
      'Rakaman NASA SDO ini memaparkan nyala suria sebenar yang memancarkan zarah bercas ke angkasa lepas.',
    license: 'Public Domain (NASA)',
    sourceUrl: 'https://images.nasa.gov/details/GSFC_20160426_SDO_m12224_SolarFlare_4K',
  },
];
