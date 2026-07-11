"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import { formatDateShort, formatNumber } from "@/lib/format";
import type { TrendPoint } from "@/lib/derive";

export function TrendChart({ data, height = 280 }: { data: TrendPoint[]; height?: number }) {
  if (data.length === 0) {
    return (
      <div
        className="flex items-center justify-center text-[13px] text-[var(--text-muted)]"
        style={{ height }}
      >
        ไม่มีข้อมูลการเคลื่อนไหวตามช่วงเวลาที่เลือก
      </div>
    );
  }

  return (
    <div>
      <div className="mb-2 flex items-center gap-4 text-[12px]">
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 rounded-full" style={{ background: "var(--series-1)" }} />
          <span className="text-[var(--text-secondary)]">รับเข้า (IN)</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-0.5 w-3 rounded-full" style={{ background: "var(--series-6)" }} />
          <span className="text-[var(--text-secondary)]">เบิกออก (OUT)</span>
        </span>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ left: 0, right: 12, top: 4, bottom: 4 }}>
          <CartesianGrid stroke="var(--gridline)" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={formatDateShort}
            stroke="var(--baseline)"
            tick={{ fill: "var(--text-muted)", fontSize: 12 }}
            axisLine={{ stroke: "var(--baseline)" }}
            tickLine={false}
            minTickGap={24}
          />
          <YAxis
            tickFormatter={formatNumber}
            stroke="var(--baseline)"
            tick={{ fill: "var(--text-muted)", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={48}
          />
          <Tooltip
            cursor={{ stroke: "var(--baseline)", strokeWidth: 1 }}
            content={({ active, payload, label }) => (
              <ChartTooltip
                active={active}
                title={formatDateShort(label as string)}
                rows={
                  payload?.map((p) => ({
                    label: p.dataKey === "in" ? "รับเข้า" : "เบิกออก",
                    value: formatNumber(p.value as number),
                    colorVar: p.dataKey === "in" ? "--series-1" : "--series-6",
                  })) ?? []
                }
              />
            )}
          />
          <Line
            type="monotone"
            dataKey="in"
            stroke="var(--series-1)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="out"
            stroke="var(--series-6)"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
