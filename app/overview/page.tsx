"use client";

import { useDashboard } from "@/components/DashboardProvider";
import { StatTile } from "@/components/StatTile";
import { ChartCard } from "@/components/ChartCard";
import { RankedBarChart } from "@/components/charts/RankedBarChart";
import { TrendChart } from "@/components/charts/TrendChart";
import { formatCurrency, formatNumber } from "@/lib/format";

export default function OverviewPage() {
  const { derived } = useDashboard();

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile
          label="มูลค่าสต็อกรวม"
          value={formatCurrency(derived.totalStockValue)}
          sublabel="คำนวณจากราคาทุน x จำนวนคงเหลือ"
        />
        <StatTile
          label="จำนวน SKU ที่ใช้งาน"
          value={formatNumber(derived.totalSkus)}
          sublabel="ตามตัวกรองที่เลือก"
        />
        <StatTile
          label="สินค้าต่ำกว่าจุดสั่งซื้อ"
          value={formatNumber(derived.lowStockList.length)}
          sublabel="ต้องพิจารณาสั่งซื้อเพิ่ม"
          accent={derived.lowStockList.length > 0 ? "warning" : "good"}
        />
        <StatTile
          label="ปริมาณเคลื่อนไหวสต็อก"
          value={formatNumber(derived.totalMovementVolume)}
          sublabel="รวม IN + OUT ตามช่วงเวลาที่เลือก"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="มูลค่าสต็อกตามหมวดหมู่" subtitle="เรียงจากมากไปน้อย">
          <RankedBarChart
            data={derived.valueByCategory.map((c) => ({ name: c.categoryName, value: c.value }))}
            valueFormatter={formatCurrency}
          />
        </ChartCard>
        <ChartCard title="แนวโน้มการรับเข้า / เบิกออก" subtitle="ตามช่วงเวลาที่เลือก">
          <TrendChart data={derived.trend} />
        </ChartCard>
      </div>
    </div>
  );
}
