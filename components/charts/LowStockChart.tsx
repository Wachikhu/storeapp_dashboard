"use client";

import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ChartTooltip } from "./ChartTooltip";
import { formatNumber } from "@/lib/format";
import type { ProductTotal } from "@/lib/derive";

function statusFor(row: ProductTotal): "critical" | "warning" {
  if (row.qty <= 0) return "critical";
  const ratio = row.qty / row.product.reorderPoint;
  return ratio < 0.5 ? "critical" : "warning";
}

export function LowStockChart({ data, height = 320 }: { data: ProductTotal[]; height?: number }) {
  if (data.length === 0) {
    return (
      <div
        className="flex items-center justify-center text-[13px] text-[var(--text-muted)]"
        style={{ height }}
      >
        ไม่มีสินค้าต่ำกว่าจุดสั่งซื้อตามตัวกรองที่เลือก
      </div>
    );
  }

  const chartData = data.map((r) => ({
    name: r.product.productName,
    qty: r.qty,
    reorderPoint: r.product.reorderPoint,
    status: statusFor(r),
    unit: r.product.unitAbbr ?? "",
  }));

  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart
        data={chartData}
        layout="vertical"
        margin={{ left: 8, right: 24, top: 4, bottom: 4 }}
        barCategoryGap={10}
      >
        <XAxis
          type="number"
          tickFormatter={formatNumber}
          stroke="var(--baseline)"
          tick={{ fill: "var(--text-muted)", fontSize: 12 }}
          axisLine={{ stroke: "var(--baseline)" }}
          tickLine={false}
        />
        <YAxis
          type="category"
          dataKey="name"
          width={160}
          stroke="var(--baseline)"
          tick={{ fill: "var(--text-secondary)", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          cursor={{ fill: "var(--gridline)", opacity: 0.4 }}
          content={({ active, payload }) => {
            const row = payload?.[0]?.payload;
            if (!row) return null;
            return (
              <ChartTooltip
                active={active}
                title={row.name}
                rows={[
                  {
                    label: `คงเหลือ (${row.unit})`,
                    value: formatNumber(row.qty),
                    colorVar: row.status === "critical" ? "--status-critical" : "--status-warning",
                  },
                  {
                    label: "จุดสั่งซื้อ",
                    value: formatNumber(row.reorderPoint),
                    colorVar: "--baseline",
                  },
                ]}
              />
            );
          }}
        />
        <Bar dataKey="reorderPoint" fill="var(--baseline)" radius={[0, 4, 4, 0]} maxBarSize={16} />
        <Bar dataKey="qty" radius={[0, 4, 4, 0]} maxBarSize={16}>
          {chartData.map((row, i) => (
            <Cell
              key={i}
              fill={row.status === "critical" ? "var(--status-critical)" : "var(--status-warning)"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
