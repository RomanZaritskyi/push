import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/auth-provider";
import { Avatar } from "../../shared/avatar";
import { TabBar } from "../../shared/tab-bar";
import { GoalGlyph, BellGlyph, ThemeGlyph } from "../../shared/icons";
import { ThemeToggle } from "./theme-toggle";
import type { ReactNode } from "react";

export function Profile() {
  const nav = useNavigate();
  const { user, signOut } = useAuth();

  // mock lifetime aggregates
  const totalAll = 1247;
  const daysActive = 28;
  const streak = 5;
  const best = 78;

  const onSignOut = () => {
    signOut();
    nav("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col text-ink">
      <div className="flex-1 flex flex-col px-5.5 pt-3.5">
        <div className="text-center text-lg font-bold tracking-[0.3px]">
          Profile
        </div>

        {/* hero */}
        <div className="mt-7 flex flex-col items-center gap-3.5">
          <Avatar initials={user?.initials ?? "OL"} size={92} />
          <div className="text-center">
            <div
              className="font-extrabold text-[22px]"
              style={{ letterSpacing: "-0.3px" }}
            >
              {user?.name ?? "Oleh"}
            </div>
            <div className="text-xs text-muted mt-1">
              Member · since {user?.memberSince ?? "May 2026"}
            </div>
          </div>
        </div>

        {/* lifetime stats */}
        <Section label="LIFETIME STATS">
          <div className="p-4.5 bg-surface/70 backdrop-blur-sm border border-border-soft rounded-2xl">
            <div className="flex items-baseline gap-1.5">
              <div
                className="text-[48px] font-extrabold tabular-nums leading-none text-accent"
                style={{ letterSpacing: "-1.5px" }}
              >
                {totalAll.toLocaleString()}
              </div>
              <div className="text-xs text-muted font-semibold">
                total pushups
              </div>
            </div>
            <div className="flex gap-4 mt-4 pt-3.5 border-t border-dashed border-border-soft">
              <Stat label="DAYS ACTIVE" value={daysActive} />
              <Hairline />
              <Stat label="STREAK" value={streak} color="var(--accent)" />
              <Hairline />
              <Stat label="BEST" value={best} />
            </div>
          </div>
        </Section>

        {/* settings */}
        <Section label="SETTINGS">
          <div className="rounded-xl overflow-hidden border border-border-soft bg-surface/70 backdrop-blur-sm">
            <Row
              icon={<GoalGlyph color="var(--ink2)" />}
              label="Daily goal"
              value="100 reps"
            />
            <Divider />
            <Row
              icon={<BellGlyph color="var(--ink2)" />}
              label="Reminders"
              value="Off"
            />
            <Divider />
            <Row
              icon={<ThemeGlyph color="var(--ink2)" />}
              label="Theme"
              control={<ThemeToggle />}
            />
          </div>
        </Section>

        <div className="flex-1" />

        {/* sign out */}
        <button
          onClick={onSignOut}
          className="text-center py-3.5 mb-1.5 text-[13px] font-semibold cursor-pointer select-none"
          style={{ color: "var(--accent3)" }}
        >
          Sign out
        </button>
      </div>

      <TabBar />
    </div>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-7">
      <div className="text-[10px] uppercase tracking-wider font-bold text-muted mb-2.5">
        {label}
      </div>
      {children}
    </div>
  );
}

function Stat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color?: string;
}) {
  return (
    <div className="flex-1">
      <div className="text-[10px] uppercase tracking-wider font-bold text-muted">
        {label}
      </div>
      <div
        className="text-[22px] font-bold tabular-nums mt-1"
        style={{ color: color ?? "var(--ink)" }}
      >
        {value}
      </div>
    </div>
  );
}

function Hairline() {
  return <div className="w-px bg-border-soft" />;
}

function Divider() {
  return <div className="h-px bg-border-soft" />;
}

function Row({
  icon,
  label,
  value,
  control,
}: {
  icon: ReactNode;
  label: string;
  value?: string;
  control?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="w-8 h-8 rounded-lg bg-surface2/80 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1 text-sm font-semibold">{label}</div>
      {control ? (
        control
      ) : (
        <>
          <div className="text-xs text-muted">{value}</div>
          <div className="text-muted2 text-lg leading-none">›</div>
        </>
      )}
    </div>
  );
}
