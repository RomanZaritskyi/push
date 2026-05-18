import { BarChart, Bar, XAxis, ResponsiveContainer, Cell } from "recharts";

type Datum = { label: string; value: number };

export function Chart({ data }: { data: Datum[] }) {
  return (
    <div style={{ width: "100%", height: 140 }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 8, right: 0, left: 0, bottom: 0 }}>
          <XAxis
            dataKey="label"
            tick={{ fill: "var(--muted2)", fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} maxBarSize={18}>
            {data.map((d, i) => (
              <Cell
                key={i}
                fill={d.value > 0 ? "var(--accent)" : "var(--surface2)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
