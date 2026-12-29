import { FlaskConical, Gamepad2, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RescueMission } from '../components/learning/RescueMission';
import { useApp } from '../context/AppContext';
import { FOUNDATION_SKILLS, weakestFoundationSkill } from '../lib/rescueMission';

export function RescueMissionPage() {
  const { progress } = useApp();
  const weakest = weakestFoundationSkill(progress.foundationSkills);

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6">
      <div>
        <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-extrabold uppercase" style={{ backgroundColor: 'var(--accent-primary-soft)', borderColor: 'var(--accent-primary)', color: 'var(--accent-primary)' }}>
          <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Misi Penyelamat 3 Minit</span>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
          Main Dulu. Asas Sains Jadi Kukuh.
        </h1>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          5 cabaran pendek: istilah, pemboleh ubah KPS, graf, unit dan ayat jawapan.
          Tiada pemasa, salah dapat petunjuk dan cubaan kedua. Kemahiran paling lemah kamu didahulukan.
        </p>
        <p className="tabular-nums mt-2 flex flex-wrap items-center gap-3 text-xs font-extrabold" style={{ color: 'var(--ink-secondary)' }}>
          <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" style={{ color: 'var(--accent-gold)' }} aria-hidden="true" /> Bintang Penguasaan: {progress.masteryStars ?? 0}</span>
          <span>Bintang Usaha: {progress.effortStars ?? 0}</span>
          <span>Hari Kamu Hadir Belajar: {progress.daysPresent ?? 0} (tidak pernah reset)</span>
        </p>
      </div>

      <RescueMission />

      <section aria-labelledby="foundation-lab" className="rounded-3xl border p-5 sm:p-6" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
        <h2 id="foundation-lab" className="flex items-center gap-2 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          <FlaskConical className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          Foundation Lab Sains
        </h2>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
          Lima kemahiran asas yang pelajar lemah perlukan sebelum bab yang lebih susah.
          Misi di atas melatih kelima-limanya, bermula dengan yang paling lemah.
        </p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {FOUNDATION_SKILLS.map((skill) => {
            const state = progress.foundationSkills?.[skill.id];
            const isWeakest = skill.id === weakest;
            return (
              <div key={skill.id} className="rounded-2xl border p-4" style={{ backgroundColor: isWeakest ? 'var(--accent-primary-soft)' : 'var(--bg-canvas)', borderColor: isWeakest ? 'var(--accent-primary)' : 'var(--border-subtle)' }}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>{skill.label}</h3>
                  {isWeakest && <span className="rounded-full px-2 py-0.5 text-[11px] font-extrabold" style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--ink-on-accent)' }}>Fokus Misi</span>}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>{skill.desc}</p>
                <p className="tabular-nums mt-2 text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
                  {state && state.attempts > 0
                    ? `${state.correct} betul daripada ${state.attempts} cabaran · ${state.corrections} pembetulan`
                    : 'Belum dicuba lagi, bukan lemah.'}
                </p>
              </div>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/alatan" className="inline-flex min-h-[44px] items-center rounded-full border px-5 py-2 text-sm font-extrabold" style={{ borderColor: 'var(--border-strong)', color: 'var(--accent-primary)' }}>
            Alatan KPS &amp; Formula
          </Link>
          <Link to="/diagnostik" className="inline-flex min-h-[44px] items-center rounded-full border px-5 py-2 text-sm font-bold" style={{ borderColor: 'var(--border-subtle)', color: 'var(--ink-secondary)' }}>
            Untuk Ibu Bapa: Diagnostik
          </Link>
        </div>
      </section>
    </div>
  );
}
