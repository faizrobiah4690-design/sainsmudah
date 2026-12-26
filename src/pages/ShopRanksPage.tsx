import { ArrowLeft, CheckCircle2, Coins, Lightbulb, Shield, Sparkles, Trophy } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getToneColors,
  ScientistAvatarIcon,
} from '../components/learning/ScientistAvatarIcon';
import { useApp } from '../context/AppContext';
import {
  getRankProgressPercent,
  getScientistRank,
  SCIENTIST_AVATARS,
  SCIENTIST_RANKS,
  SHOP_ITEMS,
} from '../lib/tuition';
import type { ShopItemId } from '../types/science';

export function ShopRanksPage() {
  const { progress, buyShopItem, equipAvatar } = useApp();
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const currentRank = getScientistRank(progress.xp);
  const rankPct = getRankProgressPercent(progress.xp);
  const currentTone = getToneColors(currentRank.badgeTone);

  const consumables = SHOP_ITEMS.filter((item) => item.kind === 'consumable');

  const handleBuy = (itemId: ShopItemId) => {
    const res = buyShopItem(itemId);
    setFeedback({ ok: res.ok, text: res.message });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--ink-secondary)',
          }}
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Kembali ke Laluan A</span>
        </Link>

        <div
          className="tabular-nums inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-extrabold"
          style={{
            backgroundColor: 'var(--accent-gold-soft)',
            borderColor: 'var(--accent-gold)',
            color: 'var(--accent-gold)',
          }}
        >
          <Coins className="h-4 w-4" aria-hidden="true" />
          <span>{progress.coins} Syiling Percuma</span>
        </div>
      </div>

      <header
        className="rounded-3xl border p-5 sm:p-7"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-md)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl border-2"
              style={{
                backgroundColor: currentTone.bg,
                borderColor: currentTone.fg,
                color: currentTone.fg,
              }}
            >
              <ScientistAvatarIcon avatarId={progress.equippedAvatar} className="h-8 w-8" />
            </span>
            <div>
              <span
                className="inline-flex items-center gap-1 text-xs font-extrabold uppercase"
                style={{ color: currentTone.fg }}
              >
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pangkat Semasa Anda</span>
              </span>
              <h1 className="mt-0.5 text-2xl font-extrabold sm:text-3xl" style={{ color: 'var(--ink-primary)' }}>
                {currentRank.title}
              </h1>
              <p className="tabular-nums mt-0.5 text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                {progress.xp} XP terkumpul ·{' '}
                {currentRank.nextMinXp !== null
                  ? `${currentRank.nextMinXp - progress.xp} XP lagi ke pangkat seterusnya`
                  : 'Pangkat tertinggi telah dicapai!'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-extrabold">
            <span
              className="tabular-nums inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
              style={{
                backgroundColor: 'var(--theme-f2-soft)',
                borderColor: 'var(--theme-f2)',
                color: 'var(--theme-f2)',
              }}
            >
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pelindung Streak: {progress.streakFreezes ?? 0}</span>
            </span>
            <span
              className="tabular-nums inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5"
              style={{
                backgroundColor: 'var(--accent-gold-soft)',
                borderColor: 'var(--accent-gold)',
                color: 'var(--accent-gold)',
              }}
            >
              <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Token Petunjuk: {progress.hintTokens ?? 0}</span>
            </span>
          </div>
        </div>

        <div className="mt-5 h-3 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--bg-muted)' }}>
          <div
            className="h-full rounded-full"
            style={{ width: `${rankPct}%`, backgroundColor: currentTone.fg }}
          />
        </div>

        <p className="mt-3 text-xs" style={{ color: 'var(--ink-muted)' }}>
          100% percuma selamanya. Syiling hanya diperoleh daripada aktiviti belajar, kuiz, makmal,
          dan permainan SainsMudah: tiada bayaran wang sebenar.
        </p>
      </header>

      {feedback && (
        <div
          role="status"
          className="flex items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-sm font-bold"
          style={{
            backgroundColor: feedback.ok ? 'var(--success-soft)' : 'var(--danger-soft)',
            borderColor: feedback.ok ? 'var(--success)' : 'var(--danger)',
            color: 'var(--ink-primary)',
          }}
        >
          <span>{feedback.text}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="text-xs font-extrabold underline"
          >
            Tutup
          </button>
        </div>
      )}

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
          <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
            Bekalan Bantu Belajar
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {consumables.map((item) => {
            const isFreeze = item.id === 'streak-freeze';
            const ownedCount = isFreeze ? progress.streakFreezes ?? 0 : progress.hintTokens ?? 0;
            const canAfford = progress.coins >= item.cost;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: isFreeze ? 'var(--theme-f2-soft)' : 'var(--accent-gold-soft)',
                        color: isFreeze ? 'var(--theme-f2)' : 'var(--accent-gold)',
                      }}
                    >
                      {isFreeze ? (
                        <Shield className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Lightbulb className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    <span
                      className="tabular-nums rounded-full px-3 py-1 text-xs font-extrabold"
                      style={{
                        backgroundColor: 'var(--bg-muted)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      Dimiliki: {ownedCount}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!canAfford}
                  onClick={() => handleBuy(item.id)}
                  className="pill-cta mt-4 min-h-[44px] w-full justify-center px-4 py-2 text-xs disabled:opacity-50"
                >
                  <Coins className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">Tukar ({item.cost} Syiling)</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          Koleksi Avatar Saintis
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SCIENTIST_AVATARS.map((avatar) => {
            const owned = progress.ownedAvatars.includes(avatar.id);
            const equipped = progress.equippedAvatar === avatar.id;
            const tone = getToneColors(avatar.tone);
            const shopItem = SHOP_ITEMS.find((s) => s.avatarId === avatar.id);
            const canAfford = progress.coins >= avatar.cost;

            return (
              <article
                key={avatar.id}
                className="flex flex-col justify-between rounded-3xl border p-5"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: equipped ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  boxShadow: equipped ? 'var(--shadow-md)' : 'var(--shadow-sm)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border"
                      style={{
                        backgroundColor: tone.bg,
                        borderColor: tone.fg,
                        color: tone.fg,
                      }}
                    >
                      <ScientistAvatarIcon avatarId={avatar.id} className="h-6 w-6" />
                    </span>
                    {equipped && (
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-extrabold"
                        style={{
                          backgroundColor: 'var(--success-soft)',
                          color: 'var(--success)',
                        }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Dipakai
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-base font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {avatar.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {avatar.subtitle}
                  </p>
                </div>

                {owned ? (
                  <button
                    type="button"
                    disabled={equipped}
                    onClick={() => {
                      equipAvatar(avatar.id);
                      setFeedback({ ok: true, text: `Avatar ${avatar.name} kini dipakai.` });
                    }}
                    className="mt-4 min-h-[42px] w-full rounded-full border px-4 py-2 text-xs font-extrabold transition-colors disabled:opacity-60"
                    style={{
                      backgroundColor: equipped ? 'var(--success-soft)' : 'var(--bg-mint)',
                      borderColor: equipped ? 'var(--success)' : 'var(--border-strong)',
                      color: equipped ? 'var(--success)' : 'var(--accent-primary)',
                    }}
                  >
                    {equipped ? 'Sedang Dipakai' : 'Pakai Avatar'}
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!canAfford || !shopItem}
                    onClick={() => shopItem && handleBuy(shopItem.id)}
                    className="pill-cta mt-4 min-h-[42px] w-full justify-center px-4 py-2 text-xs disabled:opacity-50"
                  >
                    <Coins className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="tabular-nums">Buka ({avatar.cost} Syiling)</span>
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-extrabold" style={{ color: 'var(--ink-primary)' }}>
          Tangga Pangkat Saintis (XP)
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SCIENTIST_RANKS.map((rank) => {
            const unlocked = progress.xp >= rank.minXp;
            const isCurrent = rank.id === currentRank.id;
            const tone = getToneColors(rank.badgeTone);

            return (
              <div
                key={rank.id}
                className="rounded-2xl border p-4"
                style={{
                  backgroundColor: isCurrent ? tone.bg : 'var(--bg-surface)',
                  borderColor: isCurrent ? tone.fg : unlocked ? 'var(--success)' : 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold" style={{ color: 'var(--ink-primary)' }}>
                    {rank.title}
                  </span>
                  {unlocked && (
                    <CheckCircle2
                      className="h-4 w-4 shrink-0"
                      style={{ color: isCurrent ? tone.fg : 'var(--success)' }}
                      aria-hidden="true"
                    />
                  )}
                </div>
                <div className="tabular-nums mt-1 text-xs font-semibold" style={{ color: 'var(--ink-secondary)' }}>
                  {rank.minXp} XP {rank.nextMinXp ? `- ${rank.nextMinXp - 1} XP` : 'ke atas'}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
