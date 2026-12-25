import { Atom, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { allChapters, form1Chapters, form2Chapters, form3Chapters } from '../../data';
import { YOUTUBE_VIDEO_COUNT } from '../../data/youtubeStats';
import { LAB_METADATA } from '../labs/labMetadata';

export function Footer() {
  const labCount = Object.keys(LAB_METADATA).length;
  const totalQuestions = allChapters.reduce((sum, ch) => sum + ch.questions.length, 0);

  return (
    <footer
      className="no-print border-t pb-28 lg:pb-10"
      style={{
        backgroundColor: 'var(--footer-bg)',
        borderColor: 'var(--footer-border)',
        color: 'var(--footer-ink)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-6 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link to="/" className="inline-flex items-center gap-2 font-extrabold tracking-tight">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-full"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--ink-on-accent)',
                }}
              >
                <Atom className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg">SainsMudah</span>
            </Link>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--footer-muted)' }}>
              Platform pembelajaran interaktif percuma dengan {allChapters.length} bab, {totalQuestions} soalan latihan dan {labCount} makmal maya untuk Sains KSSM Tingkatan 1, 2 dan 3.
            </p>
            <div
              className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs"
              style={{
                backgroundColor: 'var(--footer-surface)',
                borderColor: 'var(--footer-border)',
                color: 'var(--footer-ink)',
              }}
            >
              <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary-vivid)' }} aria-hidden="true" />
              <span>100% Percuma, Tanpa Akaun</span>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="text-xs font-extrabold tracking-wider uppercase" style={{ color: 'var(--footer-muted)' }}>
              Kandungan KSSM
            </h3>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/kurikulum?form=1" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Sains Tingkatan 1 ({form1Chapters.length} Bab)
                </Link>
              </li>
              <li>
                <Link to="/kurikulum?form=2" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Sains Tingkatan 2 ({form2Chapters.length} Bab)
                </Link>
              </li>
              <li>
                <Link to="/kurikulum?form=3" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Sains Tingkatan 3 ({form3Chapters.length} Bab)
                </Link>
              </li>
              <li>
                <Link to="/kurikulum" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Semua {allChapters.length} Bab Bergambar
                </Link>
              </li>
              <li>
                <Link to="/video" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Perpustakaan Video YouTube ({YOUTUBE_VIDEO_COUNT} Video)
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="text-xs font-extrabold tracking-wider uppercase" style={{ color: 'var(--footer-muted)' }}>
              Mod Pembelajaran
            </h3>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/permainan" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Arked Permainan Sains (Kembara Saintis)
                </Link>
              </li>
              <li>
                <Link to="/makmal" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  {labCount} Makmal Maya Interaktif
                </Link>
              </li>
              <li>
                <Link to="/cabaran" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Cabaran Pilihan &amp; Lawan SainsBot
                </Link>
              </li>
              <li>
                <Link to="/alatan?tab=formula" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Kalkulator Formula KSSM
                </Link>
              </li>
              <li>
                <Link to="/alatan?tab=kps" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Jurulatih Pemboleh Ubah KPS
                </Link>
              </li>
              <li>
                <Link to="/alatan?tab=kad" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Kad Imbas Mnemonik
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="text-xs font-extrabold tracking-wider uppercase" style={{ color: 'var(--footer-muted)' }}>
              Bantuan &amp; Ibu Bapa
            </h3>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/info#mula" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Panduan Mula Pantas
                </Link>
              </li>
              <li>
                <Link to="/info#panduan" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Panduan Ibu Bapa
                </Link>
              </li>
              <li>
                <Link to="/info#privasi" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Tentang &amp; Privasi
                </Link>
              </li>
              <li>
                <Link to="/info#faq" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  FAQ &amp; Lapor Ralat
                </Link>
              </li>
              <li>
                <Link to="/uasa" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Simulator Peperiksaan UASA
                </Link>
              </li>
              <li>
                <Link to="/diagnostik" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Ujian Diagnostik Kendiri
                </Link>
              </li>
              <li>
                <Link to="/kemajuan" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Kad Laporan &amp; Sandaran JSON
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-8 flex flex-col items-start justify-between gap-2 border-t pt-5 text-xs sm:flex-row sm:items-center"
          style={{
            borderColor: 'var(--footer-border)',
            color: 'var(--footer-muted)',
          }}
        >
          <span>Data pembelajaran disimpan dalam storan tempatan peranti ini sahaja.</span>
          <span>Media awam: NASA &amp; Wikimedia Commons (CC0 / CC BY / CC BY-SA).</span>
        </div>
      </div>
    </footer>
  );
}
