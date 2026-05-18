import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProgressRing } from "../../shared/progress-ring";
import { ChevronLeft } from "../../shared/icons";
import { PrimaryButton } from "../../shared/primaty-button";
import { BigStepBtn } from "./big-step-btn";

const PRESETS = [10, 20, 30, 50];

export function LogPushups() {
  const nav = useNavigate();
  const [v, setV] = useState(15);
  const set = (n: number) => setV(Math.max(1, Math.min(300, n)));

  const onSave = () => {
    // TODO step 11+: write to api/sessions
    nav(`/done?count=${v}`, { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col text-ink px-5.5 pt-3.5 pb-7">
      {/* header */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => nav("/home")}
          className="w-9.5 h-9.5 rounded-full bg-surface/75 backdrop-blur-sm border border-border-soft flex items-center justify-center cursor-pointer"
          aria-label="Back"
        >
          <ChevronLeft />
        </button>
        <div className="flex-1 text-center text-lg font-bold tracking-[0.3px]">
          How many?
        </div>
        <div className="w-9.5" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-3">
        <div className="text-xs text-muted tracking-wider">
          tap −/+ or scroll the wheel
        </div>

        <ProgressRing
          size={240}
          stroke={10}
          value={Math.min(1, v / 100)}
          trackColor="var(--surface)"
        >
          <div
            className="text-[108px] font-extrabold tabular-nums leading-none"
            style={{ letterSpacing: "-1.5px" }}
          >
            {v}
          </div>
        </ProgressRing>

        <div className="text-[13px] font-bold tracking-[1.2px] uppercase text-muted">
          REPS
        </div>

        {/* stepper */}
        <div className="flex gap-4 mt-3">
          <BigStepBtn label="−" onClick={() => set(v - 1)} />
          <BigStepBtn label="−5" onClick={() => set(v - 5)} small />
          <BigStepBtn label="+5" onClick={() => set(v + 5)} small />
          <BigStepBtn label="+" onClick={() => set(v + 1)} />
        </div>

        {/* presets */}
        <div className="flex gap-2 mt-3.5">
          {PRESETS.map((n) => {
            const active = v === n;
            return (
              <button
                key={n}
                onClick={() => set(n)}
                className={
                  "px-3.5 py-1.5 rounded-full font-bold text-sm tracking-[0.2px] cursor-pointer select-none border " +
                  (active
                    ? "bg-accent text-bg border-accent"
                    : "bg-surface/75 backdrop-blur-sm text-muted border-border-soft")
                }
              >
                {n}
              </button>
            );
          })}
        </div>
      </div>

      <PrimaryButton onClick={onSave}>Save</PrimaryButton>
    </div>
  );
}
