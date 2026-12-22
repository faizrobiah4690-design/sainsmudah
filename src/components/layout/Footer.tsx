import { Atom, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer
      className="border-t pb-28 lg:pb-10"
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
              Platform pembelajaran interaktif percuma untuk membantu pelajar Tingkatan 1, 2 dan 3 menguasai Sains KSSM hingga Skor A UASA.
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
                  Sains Tingkatan 1 (9 Bab)
                </Link>
              </li>
              <li>
                <Link to="/kurikulum?form=2" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Sains Tingkatan 2 (13 Bab)
                </Link>
              </li>
              <li>
                <Link to="/kurikulum?form=3" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Sains Tingkatan 3 (10 Bab)
                </Link>
              </li>
              <li>
                <Link to="/kurikulum" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Semua 32 Bab Bergambar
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
                  Arked 7 Permainan Sains (77 Level)
                </Link>
              </li>
              <li>
                <Link to="/makmal" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  16 Makmal Maya Interaktif
                </Link>
              </li>
              <li>
                <Link to="/cabaran" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Kuiz Kilat &amp; Lawan SainsBot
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
                <Link to="/alatan?tab=flashcard" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Kad Imbas Mnemonik
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="text-xs font-extrabold tracking-wider uppercase" style={{ color: 'var(--footer-muted)' }}>
              Persediaan Skor A
            </h3>
            <ul className="space-y-2 text-xs font-medium">
              <li>
                <Link to="/uasa" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Simulator Peperiksaan UASA
                </Link>
              </li>
              <li>
                <Link to="/diagnostik" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Ujian Diagnostik 2 Minit
                </Link>
              </li>
              <li>
                <Link to="/kemajuan" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Kad Laporan &amp; Lencana
                </Link>
              </li>
              <li>
                <Link to="/kemajuan" className="hover:underline" style={{ color: 'var(--footer-ink)' }}>
                  Sandaran Data JSON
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
          <span>Data pembelajaran disimpan terus dalam peranti anda secara selamat.</span>
          <span>Media B-roll awam: NASA &amp; Wikimedia Commons (CC0 / CC BY / CC BY-SA).</span>
        </div>
      </div>
    </footer>
  );
}
