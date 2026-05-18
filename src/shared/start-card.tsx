type Props = {
  label: string;
  value: number | string;
  accentColor?: string;
};

export function StatCard({ label, value, accentColor }: Props) {
  return (
    <div className="flex-1 bg-surface/70 backdrop-blur-sm border border-border-soft rounded-2xl px-3 py-3.5">
      <div className="text-[10px] uppercase tracking-wider font-bold text-muted">
        {label}
      </div>
      <div
        className="text-[28px] font-extrabold tabular-nums leading-tight mt-1"
        style={{ color: accentColor ?? "var(--ink)" }}
      >
        {value}
      </div>
    </div>
  );
}
