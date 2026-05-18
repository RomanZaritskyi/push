import type { ReactNode } from "react";

type Props = {
  size?: number;
  stroke?: number;
  value: number;
  color?: string;
  trackColor?: string;
  glow?: boolean;
  children?: ReactNode;
};

export function ProgressRing({
  size = 236,
  stroke = 14,
  value,
  color = "var(--accent)",
  trackColor = "var(--surface2)",
  glow = true,
  children,
}: Props) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, value));
  const dash = c * clamped;
  const id = `ring-glow-${size}-${stroke}`;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {glow && (
          <defs>
            <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="0" />
            </filter>
          </defs>
        )}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={trackColor}
          strokeWidth={stroke}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          filter={glow ? `url(#${id})` : undefined}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {children}
      </div>
    </div>
  );
}
