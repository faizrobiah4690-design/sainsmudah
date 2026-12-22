import {
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  HelpCircle,
  Lock,
  MessageSquareWarning,
  ShieldAlert,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { allChapters } from '../data';

const PARENT_STEPS = [
  {
    step: 1,
    title: 'Tetapkan Tingkatan Anak',
    desc: 'Di halaman utama, pilih Tingkatan 1, 2 atau 3 supaya kurikulum, makmal maya, kad imbas, dan latihan sentiasa sepadan dengan tahap anak.',
    to: '/',
    cta: 'Pilih di Utama',
  },
  {
    step: 2,
    title: 'Temani Diagnostik Tanpa Tekanan',
    desc: 'Ambil Ujian Diagnostik Kendiri tanpa had masa. Galakkan anak memilih "Saya belum tahu" jika belum pernah belajar topik tersebut supaya tidak tertekan.',
    to: '/diagnostik',
    cta: 'Buka Diagnostik',
  },
  {
    step: 3,
    title: 'Ikut Pelan Pemulihan & Bab Dicadangkan',
    desc: 'Utamakan bab yang bertanda "Perlu Ulang Kaji" dahulu. Baca nota mikro langkah demi langkah dengan analogi mudah dan fungsi Baca Kuat.',
    to: '/kurikulum',
    cta: 'Lihat Kurikulum',
  },
  {
    step: 4,
    title: 'Guna Makmal Bila Konsep Kabur',
    desc: 'Bila anak sukar membayangkan formula atau tindak balas, buka makmal maya interaktif supaya mereka nampak sendiri perubahan sebab dan akibat.',
    to: '/makmal',
    cta: 'Terokai Makmal',
  },
  {
    step: 5,
    title: 'Latih Dengan Permainan & Kad Imbas Secara Santai',
    desc: 'Gunakan arked permainan sains dan kad imbas mnemonik sebagai aktiviti ulang kaji santai selama 10 hingga 15 minit supaya ingatan kekal lama.',
    to: '/permainan',
    cta: 'Arked Permainan',
  },
  {
    step: 6,
    title: 'Semak Kad Laporan & PBD Seminggu Sekali',
    desc: 'Lihat anggaran TP1 hingga TP6 serta kemajuan bab di Kad Laporan. Anda juga boleh menyalin ringkasan WhatsApp atau mencetak PDF untuk simpanan.',
    to: '/kemajuan',
    cta: 'Kad Laporan',
  },
  {
    step: 7,
    title: 'UASA Pantas Dahulu Sebelum Simulasi Penuh',
    desc: 'Mulakan dengan Mod Latihan Pantas (15 soalan) sebelum mencuba simulasi penuh 31 soalan. Cabaran kelajuan hanya ganjaran pilihan selepas konsep dikuasai.',
    to: '/uasa',
    cta: 'Simulator UASA',
  },
];

const FAQ_ITEMS = [
  {
    q: 'Adakah SainsMudah benar-benar 100% percuma?',
    a: 'Ya. Tiada yuran langganan, tiada iklan mengganggu, dan tiada akaun diperlukan. Semua nota, makmal maya, permainan dan simulator UASA boleh digunakan terus.',
  },
  {
    q: 'Di manakah data kemajuan anak saya disimpan?',
    a: 'Semua data disimpan secara tempatan dalam storan pelayar (localStorage) pada peranti ini sahaja. Tiada pelayan pusat yang mengumpul nama atau rekod anak anda.',
  },
  {
    q: 'Bolehkah lebih daripada seorang anak guna peranti yang sama?',
    a: 'Boleh. Pergi ke halaman Kemajuan (Kad Laporan) untuk menambah sehingga 5 profil adik-beradik yang berasingan dengan pilihan tingkatan masing-masing.',
  },
  {
    q: 'Adakah markah Bahagian B/C dan anggaran PBD ini rasmi?',
    a: 'Tidak. Semakan jawapan berstruktur menggunakan padanan kata kunci automatik sebagai anggaran latihan sahaja. Tahap Penguasaan PBD (TP1 hingga TP6) rasmi tetap ditentukan oleh guru sekolah.',
  },
  {
    q: 'Adakah mod dwibahasa DLP menukar keseluruhan aplikasi ke Bahasa Inggeris?',
    a: 'Tidak. Antara muka kekal dalam Bahasa Melayu supaya mudah difahami pelajar. Toggle DLP: BM+EN hanya memaparkan istilah dan soalan rujukan Bahasa Inggeris secara berdampingan.',
  },
  {
    q: 'Bagaimana jika kemajuan hilang selepas tukar telefon atau bersihkan pelayar?',
    a: 'Gunakan fungsi Sandaran JSON di halaman Kemajuan untuk memuat turun salinan rekod ke telefon atau komputer sebelum menukar peranti.',
  },
];

const REPORT_SECTIONS = [
  'Nota & Kandungan Bab',
  'Kuiz & Jawapan UASA',
  'Makmal Maya',
  'Permainan Arked',
  'Paparan / Telefon Pintar',
  'Lain-lain',
];

export function InfoParentsPage() {
  const [section, setSection] = useState(REPORT_SECTIONS[0]);
  const [description, setDescription] = useState('');
  const [copied, setCopied] = useState(false);

  const totalQuestions = allChapters.reduce((sum, ch) => sum + ch.questions.length, 0);

  const generatedReport = [
    '[Laporan Ralat SainsMudah - Tanpa Data Peribadi]',
    `Bahagian: ${section}`,
    `Halaman Semasa: ${typeof window !== 'undefined' ? window.location.origin : 'SainsMudah'}`,
    `Huraian: ${description.trim() || '(Sila taip huraian ringkas di atas)'}`,
    `Tarikh: ${new Date().toISOString().slice(0, 10)}`,
  ].join('\n');

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(generatedReport);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <header
        className="rounded-3xl border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-mint)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-extrabold uppercase"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--accent-primary)',
          }}
        >
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Panduan Ibu Bapa, Guru &amp; Pelajar</span>
        </div>
        <h1
          className="mt-3 text-2xl font-extrabold sm:text-3xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          Panduan Guna, Privasi &amp; Ketelusan SainsMudah
        </h1>
        <p
          className="mt-2 max-w-3xl text-sm leading-relaxed"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Halaman ini menerangkan urutan belajar yang tenang untuk pelajar lemah, sumber rujukan
          KSSM, dasar privasi tanpa akaun, soalan lazim, serta cara melapor ralat tanpa berkongsi
          maklumat peribadi anak.
        </p>
      </header>

      <section
        id="panduan"
        className="space-y-4 rounded-3xl border p-5 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            7 Langkah Urutan Guna (Panduan Ibu Bapa)
          </h2>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Fokus utama ialah membina kefahaman dan keyakinan secara berperingkat. Elakkan memaksa
          anak mengejar masa laju sebelum asas konsep benar-benar difahami.
        </p>

        <ol className="grid gap-3 md:grid-cols-2">
          {PARENT_STEPS.map((item) => (
            <li
              key={item.step}
              className="flex flex-col justify-between rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span
                    className="tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--ink-on-accent)',
                    }}
                  >
                    {item.step}
                  </span>
                  <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {item.desc}
                </p>
              </div>
              <div className="mt-3">
                <Link
                  to={item.to}
                  className="inline-flex min-h-[36px] items-center rounded-full border px-3 py-1 text-xs font-bold transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {item.cta}
                </Link>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section
          id="tentang"
          className="space-y-3 rounded-3xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" style={{ color: 'var(--success)' }} aria-hidden="true" />
            <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Tentang SainsMudah &amp; Sumber
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
              <span>100% percuma, tiada iklan, tiada langganan dan tiada pendaftaran akaun.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
              <span>
                Dirangka berdasarkan rujukan silibus Sains KSSM Tingkatan 1 hingga 3 merangkumi{' '}
                <strong style={{ color: 'var(--ink-primary)' }}>{allChapters.length} bab</strong>{' '}
                dan <strong style={{ color: 'var(--ink-primary)' }}>{totalQuestions} soalan latihan</strong>.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
              <span>
                Kredit media foto dan video B-roll awam daripada NASA dan Wikimedia Commons
                mengikut lesen bebas (Public Domain / CC0 / CC BY / CC BY-SA).
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--success)' }} aria-hidden="true" />
              <span>
                SainsMudah ialah alat latihan kendiri komuniti dan bukan laman rasmi Kementerian
                Pendidikan Malaysia (KPM).
              </span>
            </li>
          </ul>
        </section>

        <section
          id="privasi"
          className="space-y-3 rounded-3xl border p-5 sm:p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <h2 className="text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Privasi &amp; Data Anak
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <span>
                Semua profil, XP, lencana dan rekod kuiz disimpan hanya di dalam{' '}
                <code className="rounded px-1 text-xs font-bold" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  localStorage
                </code>{' '}
                peranti ini.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <span>
                Tiada skrip analitik, tiada kuki pengiklanan, dan tiada penjejakan pihak ketiga
                dijalankan secara automatik.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <span>
                Video YouTube menggunakan mod privasi{' '}
                <code className="rounded px-1 text-xs font-bold" style={{ backgroundColor: 'var(--bg-muted)' }}>
                  youtube-nocookie.com
                </code>{' '}
                dengan muatan klik-untuk-main (tiada iframe atau penjejakan sehingga pelajar klik Main) serta sari kata (CC) diaktifkan secara lalai.
              </span>
            </li>
          </ul>
          <div
            className="rounded-2xl border p-3.5 text-xs leading-relaxed"
            style={{
              backgroundColor: 'var(--accent-gold-soft)',
              borderColor: 'var(--accent-gold)',
              color: 'var(--ink-primary)',
            }}
          >
            <div className="flex items-center gap-1.5 font-extrabold" style={{ color: 'var(--accent-gold)' }}>
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Amaran Mod AI Luar (Pilihan)</span>
            </div>
            <p className="mt-1">
              Secara lalai, SainsBot beroperasi 100% luar talian. Jika ibu bapa atau guru (18+)
              memilih untuk menyambung kunci API AI luar, teks soalan akan dihantar ke pelayan
              penyedia AI pihak ketiga tersebut. Jangan masukkan nama penuh, nombor IC atau alamat
              anak dalam sembang AI.
            </p>
          </div>
        </section>
      </div>

      <section
        id="faq"
        className="space-y-4 rounded-3xl border p-5 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Soalan Lazim (FAQ)
          </h2>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {FAQ_ITEMS.map((item) => (
            <article
              key={item.q}
              className="rounded-2xl border p-4"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                {item.q}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                {item.a}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="lapor-ralat"
        className="space-y-4 rounded-3xl border p-5 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center gap-2">
          <MessageSquareWarning className="h-5 w-5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" />
          <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Lapor Ralat Tanpa Data Peribadi (Tanpa PII)
          </h2>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Jumpa jawapan silap, ejaan kurang tepat, atau paparan pelik? Jana teks laporan ringkas
          di bawah. Tiada data peribadi anak dihantar secara automatik.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-3">
            <div>
              <label
                htmlFor="report-section"
                className="block text-xs font-extrabold uppercase"
                style={{ color: 'var(--ink-muted)' }}
              >
                Bahagian Yang Terlibat
              </label>
              <select
                id="report-section"
                value={section}
                onChange={(e) => setSection(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-xl border px-3 text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              >
                {REPORT_SECTIONS.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="report-description"
                className="block text-xs font-extrabold uppercase"
                style={{ color: 'var(--ink-muted)' }}
              >
                Huraian Ringkas Ralat (Jangan tulis nama anak)
              </label>
              <textarea
                id="report-description"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Contoh: Dalam Tingkatan 2 Bab 7 soalan 3, unit tertulis A tetapi sepatutnya V..."
                className="mt-1.5 w-full rounded-xl border p-3 text-sm"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink-primary)',
                }}
              />
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-3">
            <div>
              <div className="text-xs font-extrabold uppercase" style={{ color: 'var(--ink-muted)' }}>
                Pratonton Teks Laporan
              </div>
              <pre
                className="mt-1.5 whitespace-pre-wrap rounded-2xl border p-3.5 font-mono text-xs leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--ink-primary)',
                }}
              >
                {generatedReport}
              </pre>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => void handleCopyReport()}
                className="pill-cta min-h-[44px] px-4 py-2 text-xs"
              >
                {copied ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>{copied ? 'Teks Laporan Disalin!' : 'Salin Teks Laporan'}</span>
              </button>

              <a
                href="https://github.com/faizrobiah4690-design/sainsmudah/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition-colors"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent-primary)',
                }}
              >
                <span>Buka GitHub Issues</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
