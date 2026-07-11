"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartTooltip } from "./ChartTooltip";

const SEQUENTIAL_RAMP = [
  "var(--seq-700)",
  "var(--seq-600)",
  "var(--seq-500)",
  "var(--seq-450)",
  "var(--seq-400)",
  "var(--seq-250)",
];

export function RankedBarChart({
  data,
  valueFormatter,
  height = 260,
}: {
  data: { name: string; value: number }[];
  valueFormatter: (v: number) => string;
  height?: number;
}) {
  const sorted = [...data].sort((a, b) => b.value - a.value);

  if (sorted.length === 0) {
    return (
      <div
        className="flex items-center justify-center text-[13px] text-[var(--text-muted)]"
        style={{ height }}
      >
        ไม่มีข้อมูลตามตัวกรองที่เลือก
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={sorted} layout="vertical" margin={{ left: 8, right: 24, top: 4, bottom: 4 }}>
        <XAxis
          type="number"
          tickFormatter={valueFormatter}
          stroke="var(--baseline)"
          tick={{ fill: "var(--text-muted)", fontSize: 12 }}
          axisLine={{ stroke: "var(--baseline)" }}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="name"
          width={140}
          stroke="var(--baseline)"
          tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ fill: "var(--gridline)", opacity: 0.4 }}
          content={({ active, payload }) => (
            <ChartTooltip
              active={active}
              title={payload?.[0]?.payload?.name}
              rows={
                payload?.[0]
                  ? [
                      {
                        label: "มูลค่า",
                        value: valueFormatter(payload[0].value as number),
                        colorVar: "--series-1",
                      },
                    ]
                  : []
              }
            />
          )}
        />
        <Bar dataKey="value" radius={[0, 4, 4, 0]} maxBarSize={28}>
          {sorted.map((_, i) => (
            <Cell key={i} fill={SEQUENTIAL_RAMP[Math.min(i, SEQUENTIAL_RAMP.length - 1)]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
