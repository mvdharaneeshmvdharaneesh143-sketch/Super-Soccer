type PillTone = 'success' | 'warning' | 'danger' | 'neutral';

interface StatusPillProps {
  label: string;
  tone: PillTone;
  pulse?: boolean;
}

export function StatusPill({ label, tone, pulse = false }: StatusPillProps) {
  return (
    <span className={`ss-pill ss-pill--${tone}`}>
      <span className={`ss-pill__dot ${pulse ? 'ss-pill__dot--pulse' : ''}`} />
      <span>{label}</span>
    </span>
  );
}
