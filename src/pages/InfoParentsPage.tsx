import {
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Compass,
  ExternalLink,
  FlaskConical,
  Gamepad2,
  GraduationCap,
  HelpCircle,
  Languages,
  Lock,
  MessageSquareWarning,
  PlayCircle,
  Search,
  ShieldAlert,
  ShieldCheck,
  Type,
  Users,
  Volume2,
  ArrowRight,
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

const QUICK_JUMP_LINKS = [
  { href: '#mula', label: 'Panduan Mula Pelajar' },
  { href: '#peta-ciri', label: 'Peta Fungsi' },
  { href: '#panduan', label: 'Panduan Ibu Bapa' },
  { href: '#faq', label: 'Soalan Lazim' },
  { href: '#privasi', label: 'Privasi' },
  { href: '#lapor-ralat', label: 'Lapor Ralat' },
];

const ROUTINE_STEPS = [
  {
    step: 1,
    duration: '5 minit',
    title: 'Nota Visual & Video',
    desc: 'Pilih satu bab dan baca nota mikro bergambar atau tonton video penerangan ringkas supaya nampak gambaran besar dahulu.',
    to: '/kurikulum',
    cta: 'Buka Kurikulum',
    icon: PlayCircle,
  },
  {
    step: 2,
    duration: '5 minit',
    title: 'Cuba Makmal / Slot Interaktif',
    desc: 'Main dengan pemboleh ubah atau slot interaktif untuk melihat sendiri sebab dan akibat tanpa perlu menghafal secara kosong.',
    to: '/makmal',
    cta: 'Buka Makmal Maya',
    icon: FlaskConical,
  },
  {
    step: 3,
    duration: '5 minit',
    title: 'Jawab Kuiz / Permainan',
    desc: 'Uji kefahaman dengan beberapa soalan bertahap atau latihan UASA santai untuk mengukuhkan ingatan jangka panjang.',
    to: '/uasa',
    cta: 'Cuba Latihan UASA',
    icon: GraduationCap,
  },
];

const ACCESSIBILITY_TIPS = [
  {
    title: 'Carian Pantas (Ctrl+K atau butang Cari)',
    desc: 'Lompat terus ke mana-mana bab, makmal atau permainan tanpa perlu mencari satu per satu.',
    icon: Search,
  },
  {
    title: 'Baca Kuat (Audio)',
    desc: 'Dengar nota dibacakan jika penat membaca skrin atau lebih mudah faham melalui pendengaran.',
    icon: Volume2,
  },
  {
    title: 'Saiz Teks (A / A+ / A++) & Mod Gelap',
    desc: 'Besarkan tulisan atau kurangkan silau malam di bar atas supaya mata kekal selesa.',
    icon: Type,
  },
  {
    title: 'Istilah Inggeris (DLP)',
    desc: 'Aktifkan terjemahan istilah Sains EN sebelah BM tanpa menukar bahasa utama aplikasi.',
    icon: Languages,
  },
];

const FEATURE_MAP_ITEMS = [
  {
    question: 'Tak pasti nak mula bab mana?',
    title: 'Ujian Diagnostik',
    desc: 'Semak tahap asas tanpa tekanan untuk tahu bab mana patut didahulukan.',
    to: '/diagnostik',
    cta: 'Mula Diagnostik',
    icon: Compass,
  },
  {
    question: 'Nak faham topik dari asas?',
    title: 'Kurikulum 32 Bab & Video',
    desc: 'Nota mikro langkah demi langkah, analogi mudah, gambar rajah dan video penerangan.',
    to: '/kurikulum',
    cta: 'Lihat Kurikulum',
    icon: BookOpen,
  },
  {
    question: 'Susah bayangkan eksperimen?',
    title: '16 Makmal Maya',
    desc: 'Simulasi interaktif untuk uji konsep dan lihat perubahan bacaan secara terus.',
    to: '/makmal',
    cta: 'Buka Makmal',
    icon: FlaskConical,
  },
  {
    question: 'Cepat bosan membaca nota?',
    title: 'Arked 7 Permainan & Kuiz Kilat',
    desc: 'Ulang kaji santai melalui permainan interaktif dan latihan kilat supaya kekal fokus.',
    to: '/permainan',
    cta: 'Main Permainan',
    icon: Gamepad2,
  },
  {
    question: 'Lupa formula & PM/PB/PD?',
    title: 'Alatan Skor A: Formula, KPS, Kad',
    desc: 'Rujuk kalkulator formula, jurulatih pemboleh ubah KPS dan kad imbas mnemonik.',
    to: '/alatan',
    cta: 'Buka Alatan',
    icon: Calculator,
  },
  {
    question: 'Nak bersedia untuk exam & semak kemajuan?',
    title: 'Simulator UASA & Kad Laporan',
    desc: 'Latih soalan Bahagian A, B dan C serta pantau kemajuan bab dan anggaran PBD anda.',
    to: '/uasa',
    cta: 'Simulator UASA',
    secondaryTo: '/kemajuan',
    secondaryCta: 'Kad Laporan',
    icon: GraduationCap,
  },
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
          className="inline-flex items-center gap-2 text-xs font-extrabold uppercase"
          style={{ color: 'var(--accent-primary)' }}
        >
          <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Untuk Pelajar, Ibu Bapa &amp; Guru</span>
        </div>
        <h1
          className="mt-2.5 text-2xl font-extrabold sm:text-3xl"
          style={{ color: 'var(--ink-primary)' }}
        >
          Panduan Mula, Peta Fungsi &amp; Privasi SainsMudah
        </h1>
        <p
          className="mt-2 max-w-3xl text-sm leading-relaxed"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Selamat datang ke SainsMudah. Di sini pelajar boleh ikut rutin mula pantas, ibu bapa
          dan guru boleh rujuk urutan bimbingan yang tenang, serta semak dasar privasi tanpa akaun
          dan cara melapor ralat dengan selamat.
        </p>

        <nav aria-label="Lompat ke bahagian" className="mt-5 flex flex-wrap gap-2">
          {QUICK_JUMP_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-[40px] items-center rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--ink-primary)',
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <section
        id="mula"
        className="scroll-mt-24 space-y-5 rounded-3xl border p-5 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Compass className="h-5 w-5 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
              Panduan Mula Pantas Untuk Pelajar - Guide to Start
            </h2>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Tidak perlu belajar berjam-jam sekaligus. Mulakan dengan{' '}
            <strong style={{ color: 'var(--ink-primary)' }}>Rutin 15 Minit Sehari</strong> yang
            tenang dan konsisten: 5 minit faham, 5 minit cuba, 5 minit uji diri.
          </p>
        </div>

        <ol className="grid gap-3 md:grid-cols-[repeat(3,minmax(0,1fr))]">
          {ROUTINE_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.step}
                className="flex min-w-0 flex-col justify-between rounded-2xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: 'var(--ink-on-accent)',
                      }}
                    >
                      {item.step}
                    </span>
                    <span
                      className="tabular-nums rounded-md px-2 py-0.5 text-xs font-extrabold"
                      style={{
                        backgroundColor: 'var(--accent-primary-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      {item.duration}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
                    <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4">
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="space-y-3 border-t pt-5" style={{ borderColor: 'var(--border-subtle)' }}>
          <h3 className="text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Tip Guna Aplikasi Lebih Selesa
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {ACCESSIBILITY_TIPS.map((tip) => {
              const Icon = tip.icon;
              return (
                <div
                  key={tip.title}
                  className="flex min-w-0 items-start gap-3 rounded-2xl border p-4"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: 'var(--accent-primary-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h4 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      {tip.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      {tip.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="peta-ciri"
        className="scroll-mt-24 space-y-4 rounded-3xl border p-5 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Peta Fungsi: Bila Nak Guna Bahagian Mana?
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Pilih laluan ikut keperluan semasa anda supaya masa belajar jadi lebih terarah.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-[repeat(2,minmax(0,1fr))] lg:grid-cols-[repeat(3,minmax(0,1fr))]">
          {FEATURE_MAP_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex min-w-0 flex-col justify-between rounded-2xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div>
                  <p className="text-xs font-bold" style={{ color: 'var(--accent-primary)' }}>
                    {item.question}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0" style={{ color: 'var(--ink-primary)' }} aria-hidden="true" />
                    <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed sm:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {item.desc}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Link
                    to={item.to}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <span>{item.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </Link>
                  {item.secondaryTo && item.secondaryCta && (
                    <Link
                      to={item.secondaryTo}
                      className="inline-flex min-h-[44px] items-center rounded-xl border px-3 py-2 text-xs font-bold transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      {item.secondaryCta}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section
        id="panduan"
        className="scroll-mt-24 space-y-4 rounded-3xl border p-5 sm:p-7"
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
          className="scroll-mt-24 space-y-3 rounded-3xl border p-5 sm:p-6"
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
          className="scroll-mt-24 space-y-3 rounded-3xl border p-5 sm:p-6"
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
        className="scroll-mt-24 space-y-4 rounded-3xl border p-5 sm:p-7"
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
        className="scroll-mt-24 space-y-4 rounded-3xl border p-5 sm:p-7"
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
