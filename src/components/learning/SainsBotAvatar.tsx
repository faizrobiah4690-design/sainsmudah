export function SainsBotAvatar({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="var(--accent-primary)" />
      <rect x="11" y="14" width="26" height="20" rx="8" fill="var(--bg-surface)" />
      <rect x="14.5" y="18.5" width="19" height="10" rx="4" fill="var(--ink-primary)" />
      <circle cx="19.5" cy="23.5" r="2" fill="var(--accent-primary-vivid)" />
      <circle cx="28.5" cy="23.5" r="2" fill="var(--accent-primary-vivid)" />
      <line
        x1="24"
        y1="8"
        x2="24"
        y2="14"
        stroke="var(--bg-surface)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="24" cy="7.5" r="2.5" fill="var(--accent-gold)" />
    </svg>
  );
}
