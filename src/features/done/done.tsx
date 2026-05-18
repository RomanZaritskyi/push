import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ProgressRing } from "../../shared/progress-ring";
import { PrimaryButton } from "../../shared/primaty-button";

export function Done() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const value = Math.max(1, parseInt(params.get("count") ?? "0", 10) || 0);

  // mock — replace later with api/sessions aggregates
  const todayTotal = 63;
  const streak = 5;
  const best = 78;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-ink px-7 pt-10 pb-6">
      <div
        className="text-[32px] font-extrabold text-accent mb-1.5"
        style={{ letterSpacing: "-0.5px" }}
      >
        Done
      </div>

      <div className="mt-4">
        <ProgressRing size={240} stroke={14} value={1}>
          <div
            className="text-[92px] font-extrabold tabular-nums leading-none"
            style={{ letterSpacing: "-1.5px" }}
          >
            +{value}
          </div>
          <div className="text-[11px] uppercase tracking-wider font-bold text-muted mt-1">
            SAVED
          </div>
        </ProgressRing>
      </div>

      <div className="mt-3.5 text-sm text-muted">recorded</div>

      {/* summary card */}
      <div className="mt-7 w-full p-4 bg-surface/70 backdrop-blur-sm border border-border-soft rounded-2xl">
        <div className="flex justify-between items-stretch">
          <SummaryCol label="TODAY" value={todayTotal} />
          <Hairline />
          <SummaryCol label="DAYS" value={streak} color="var(--accent)" />
          <Hairline />
          <SummaryCol label="BEST" value={best} color="var(--accent2)" />
        </div>
      </div>

      <div className="flex-1" />

      <div className="w-full">
        <PrimaryButton onClick={() => nav("/home")}>Back home</PrimaryButton>
      </div>
      <Link
        to="/log"
        className="mt-3 text-xs text-muted underline cursor-pointer select-none"
      >
        Add another set
      </Link>
    </div>
  );
}

function SummaryCol({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color?: string;
}) {
  return (
    <div className="flex-1 text-center">
      <div className="text-[10px] uppercase tracking-wider font-bold text-muted">
        {label}
      </div>
      <div
        className="text-[28px] font-extrabold tabular-nums mt-0.5"
        style={{ color: color ?? "var(--ink)" }}
      >
        {value}
      </div>
    </div>
  );
}

function Hairline() {
  return <div className="w-px bg-border-soft mx-2" />;
}
