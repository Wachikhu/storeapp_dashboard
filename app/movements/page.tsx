"use client";

import { useDashboard } from "@/components/DashboardProvider";
import { StatTile } from "@/components/StatTile";
import { ChartCard } from "@/components/ChartCard";
import { TrendChart } from "@/components/charts/TrendChart";
import { RankedBarChart } from "@/components/charts/RankedBarChart";
import { formatNumber } from "@/lib/format";

export default function MovementsPage() {
  const { derived } = useDashboard();

  const totalIn = derived.trend.reduce((s, t) => s + t.in, 0);
  const totalOut = derived.trend.reduce((s, t) => s + t.out, 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatTile label="รับเข้ารวม (IN)" value={formatNumber(totalIn)} sublabel="ตามช่วงเวลาที่เลือก" />
        <StatTile label="เบิกออกรวม (OUT)" value={formatNumber(totalOut)} sublabel="ตามช่วงเวลาที่เลือก" />
        <StatTile
          label="ปริมาณเคลื่อนไหวรวม"
          value={formatNumber(derived.totalMovementVolume)}
          sublabel="IN + OUT"
        />
      </div>

      <ChartCard title="แนวโน้มการรับเข้า / เบิกออก" subtitle="ตามช่วงเวลาที่เลือก">
        <TrendChart data={derived.trend} height={320} />
      </ChartCard>

      <ChartCard
        title="สินค้าที่เคลื่อนไหวออกมากที่สุด"
        subtitle="Top 8 ตามปริมาณเบิกออก (OUT) ในช่วงเวลาที่เลือก"
      >
        <RankedBarChart
          data={derived.topMovers.map((m) => ({ name: m.productName, value: m.qty }))}
          valueFormatter={formatNumber}
        />
      </ChartCard>
    </div>
  );
}
