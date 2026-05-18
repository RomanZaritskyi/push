import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/auth-provider";
import { Avatar } from "../../shared/avatar";
import { ProgressRing } from "../../shared/progress-ring";
import { StatCard } from "../../shared/start-card";
import { TabBar } from "../../shared/tab-bar";

export function Home() {
  const nav = useNavigate();
  const { user } = useAuth();

  // mock data — replace with api/sessions later
  const today = 42;
  const goal = 100;
  const streak = 5;
  const weekTotal = 247;
  const best = 78;

  return (
    <div className="min-h-screen flex flex-col text-ink">
      <div className="flex-1 flex flex-col px-5.5 pt-3.5">
        {/* header */}
        <div className="flex items-center gap-3">
          <Avatar
            initials={user?.initials ?? "OL"}
            onClick={() => nav("/profile")}
          />
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-wider font-bold text-muted">
              MEMBER
            </div>
            <div className="font-bold text-base leading-tight">
              Hi, {user?.name ?? "Oleh"}
            </div>
          </div>
        </div>

        {/* big ring */}
        <div className="mt-5.5 flex justify-center">
          <ProgressRing size={236} stroke={14} value={today / goal}>
            <div className="text-[11px] uppercase tracking-wider font-bold text-muted">
              TODAY
            </div>
            <div
              className="text-[86px] font-extrabold tabular-nums leading-none"
              style={{ letterSpacing: "-1.5px" }}
            >
              {today}
            </div>
            <div className="text-[11px] uppercase tracking-wider font-bold text-muted">
              GOAL {goal}
            </div>
          </ProgressRing>
        </div>

        {/* stat row */}
        <div className="flex gap-2.5 mt-5.5">
          <StatCard label="DAYS" value={streak} accentColor="var(--accent)" />
          <StatCard label="WEEK" value={weekTotal} />
          <StatCard label="BEST" value={best} accentColor="var(--accent2)" />
        </div>

        <div className="flex-1" />

        {/* CTA */}
        <div className="mb-3.5">
          <button
            onClick={() => nav("/log")}
            className="w-full px-4.5 py-5 bg-accent text-bg rounded-[14px] font-bold text-lg tracking-[0.2px] cursor-pointer select-none shadow-[0_8px_24px_rgba(56,200,232,0.25)] transition active:scale-[0.98]"
          >
            I did pushups
          </button>
          <div className="text-center text-[11px] text-muted2 mt-2">
            tap to log a set
          </div>
        </div>
      </div>

      <TabBar />
    </div>
  );
}
