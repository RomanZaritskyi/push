import { Card } from "@/components/ui/card";

type Props = {
  label: string;
  value: number | string;
  accentColor?: string;
};

export function StatCard({ label, value, accentColor }: Props) {
  return (
    <Card className="flex-1 px-3 py-3.5">
      <div className="text-[10px] uppercase tracking-wider font-bold text-muted">
        {label}
      </div>
      <div
        className="text-[28px] font-extrabold tabular-nums leading-tight mt-1"
        style={{ color: accentColor ?? "var(--ink)" }}
      >
        {value}
      </div>
    </Card>
  );
}
