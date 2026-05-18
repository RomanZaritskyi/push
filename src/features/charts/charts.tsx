import { useState, useMemo } from "react";
import { TabBar } from "../../shared/tab-bar";
import { SegmentedControl } from "./segmented-control";
import { Chart } from "./chart";

const DATASETS = [
  {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    data: [12, 0, 0, 0, 0, 0, 0],
  },
  {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    data: [12, 0, 25, 18, 30, 0, 42],
  },
  {
    labels: [
      "",
      "",
      "",
      "",
      "5",
      "",
      "",
      "",
      "",
      "10",
      "",
      "",
      "",
      "",
      "15",
      "",
      "",
      "",
      "",
      "20",
      "",
      "",
      "",
      "",
      "25",
      "",
      "",
      "",
      "",
      "30",
    ],
    data: [
      42, 30, 38, 28, 50, 24, 60, 0, 40, 35, 48, 28, 0, 55, 60, 38, 42, 50, 30,
      0, 28, 38, 42, 60, 35, 24, 0, 48, 55, 38,
    ],
  },
  {
    labels: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
    data: [42, 30, 38, 50, 24, 60, 35, 48, 38, 55],
  },
];

const RECENT = [
  { label: "Today", count: 42, today: true },
  { label: "Yesterday", count: 30, today: false },
  { label: "2 days ago", count: 18, today: false },
];

export function Charts() {
  const [period, setPeriod] = useState(1); // 0=Day, 1=Week, 2=Month, 3=Range

  const { chartData, total, avg, best } = useMemo(() => {
    const ds = DATASETS[period];
    const chartData = ds.data.map((v, i) => ({
      label: ds.labels[i],
      value: v,
    }));
    const total = ds.data.reduce((a, b) => a + b, 0);
    const nonZero = ds.data.filter((x) => x > 0);
    const avg = nonZero.length ? Math.round(total / nonZero.length) : 0;
    const best = Math.max(0, ...ds.data);
    return { chartData, total, avg, best };
  }, [period]);

  return (
    <div className="min-h-screen flex flex-col text-ink">
      <div className="flex-1 px-5.5 pt-3.5">
        <div className="text-center text-lg font-bold tracking-[0.3px]">
          PROGRESS
        </div>

        <div className="mt-4">
          <SegmentedControl
            items={["Day", "Week", "Month", "Range"]}
            active={period}
            onSelect={setPeriod}
          />
        </div>

        {/* hero card */}
        <div className="mt-5 p-4.5 bg-surface/70 backdrop-blur-sm border border-border-soft rounded-[18px]">
          <div className="text-[10px] uppercase tracking-wider font-bold text-muted">
            TOTAL
          </div>
          <div
            className="text-[56px] font-extrabold tabular-nums leading-none mt-1 text-ink"
            style={{ letterSpacing: "-2px" }}
          >
            {total}
          </div>
          <div className="text-xs text-muted2 mt-1">
            avg · <b className="text-ink2">{avg}</b> · best ·{" "}
            <b className="text-accent">{best}</b>
          </div>
          <div className="mt-4">
            <Chart data={chartData} />
          </div>
        </div>

        {/* recent list */}
        <div className="mt-4.5">
          <div className="text-[10px] uppercase tracking-wider font-bold text-muted mb-2">
            LAST 7 DAYS
          </div>
          {RECENT.map((r) => (
            <div
              key={r.label}
              className="flex items-center gap-3 py-2.5 border-b border-border-soft"
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{
                  background: r.today ? "var(--accent)" : "var(--muted2)",
                }}
              />
              <div className="flex-1 text-[13px] text-ink2">{r.label}</div>
              <div className="font-bold text-base tabular-nums">
                {r.count}{" "}
                <span className="text-[11px] text-muted2 font-medium">
                  reps
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <TabBar />
    </div>
  );
}
