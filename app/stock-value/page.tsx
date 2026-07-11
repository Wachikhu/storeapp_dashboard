"use client";

import { useDashboard } from "@/components/DashboardProvider";
import { StatTile } from "@/components/StatTile";
import { ChartCard } from "@/components/ChartCard";
import { RankedBarChart } from "@/components/charts/RankedBarChart";
import { DataTable, type Column } from "@/components/DataTable";
import { formatCurrency, formatNumber } from "@/lib/format";
import type { ProductTotal } from "@/lib/derive";

export default function StockValuePage() {
  const { derived } = useDashboard();

  const topProducts = [...derived.productTotals]
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  const columns: Column<ProductTotal>[] = [
    { header: "สินค้า", render: (r) => r.product.productName },
    { header: "หมวดหมู่", render: (r) => r.product.categoryName ?? "-" },
    { header: "คงเหลือ", align: "right", render: (r) => `${formatNumber(r.qty)} ${r.product.unitAbbr ?? ""}` },
    { header: "ราคาทุน/หน่วย", align: "right", render: (r) => formatCurrency(r.product.costPrice) },
    { header: "มูลค่ารวม", align: "right", render: (r) => formatCurrency(r.value) },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatTile label="มูลค่าสต็อกรวม" value={formatCurrency(derived.totalStockValue)} />
        <StatTile
          label="จำนวนคลังที่แสดง"
          value={formatNumber(derived.valueByWarehouse.length)}
        />
        <StatTile label="จำนวน SKU" value={formatNumber(derived.totalSkus)} />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="มูลค่าสต็อกตามคลังสินค้า">
          <RankedBarChart
            data={derived.valueByWarehouse.map((w) => ({ name: w.warehouseName, value: w.value }))}
            valueFormatter={formatCurrency}
          />
        </ChartCard>
        <ChartCard title="มูลค่าสต็อกตามหมวดหมู่">
          <RankedBarChart
            data={derived.valueByCategory.map((c) => ({ name: c.categoryName, value: c.value }))}
            valueFormatter={formatCurrency}
          />
        </ChartCard>
      </div>

      <ChartCard title="สินค้าที่มีมูลค่าสต็อกสูงสุด" subtitle="Top 10 ตามตัวกรองที่เลือก">
        <DataTable columns={columns} rows={topProducts} rowKey={(r) => r.product.id} />
      </ChartCard>
    </div>
  );
}
