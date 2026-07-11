"use client";

import { useDashboard } from "@/components/DashboardProvider";
import { StatTile } from "@/components/StatTile";
import { ChartCard } from "@/components/ChartCard";
import { LowStockChart } from "@/components/charts/LowStockChart";
import { DataTable, type Column } from "@/components/DataTable";
import { formatNumber } from "@/lib/format";
import type { ProductTotal } from "@/lib/derive";

export default function LowStockPage() {
  const { derived } = useDashboard();
  const list = derived.lowStockList;
  const criticalCount = list.filter((r) => r.qty <= 0 || r.qty / r.product.reorderPoint < 0.5).length;

  const columns: Column<ProductTotal>[] = [
    { header: "สินค้า", render: (r) => r.product.productName },
    { header: "หมวดหมู่", render: (r) => r.product.categoryName ?? "-" },
    { header: "ซัพพลายเออร์", render: (r) => r.product.supplierName ?? "-" },
    { header: "คงเหลือ", align: "right", render: (r) => `${formatNumber(r.qty)} ${r.product.unitAbbr ?? ""}` },
    { header: "จุดสั่งซื้อ", align: "right", render: (r) => formatNumber(r.product.reorderPoint) },
    {
      header: "สถานะ",
      render: (r) => {
        const critical = r.qty <= 0 || r.qty / r.product.reorderPoint < 0.5;
        return (
          <span
            className="rounded-full px-2 py-0.5 text-[12px] font-medium text-white"
            style={{ background: critical ? "var(--status-critical)" : "var(--status-warning)" }}
          >
            {critical ? "วิกฤต" : "เฝ้าระวัง"}
          </span>
        );
      },
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StatTile
          label="สินค้าต่ำกว่าจุดสั่งซื้อทั้งหมด"
          value={formatNumber(list.length)}
          accent={list.length > 0 ? "warning" : "good"}
        />
        <StatTile
          label="สินค้าระดับวิกฤต (< 50% ของจุดสั่งซื้อ)"
          value={formatNumber(criticalCount)}
          accent={criticalCount > 0 ? "critical" : "good"}
        />
      </div>

      <ChartCard
        title="คงเหลือเทียบจุดสั่งซื้อ"
        subtitle="แท่งสีคือจำนวนคงเหลือ เส้นเทาคือจุดสั่งซื้อ"
      >
        <LowStockChart data={list} />
      </ChartCard>

      <ChartCard title="รายการสินค้าที่ต้องสั่งซื้อเพิ่ม">
        {list.length === 0 ? (
          <p className="py-6 text-center text-[13px] text-[var(--text-muted)]">
            ไม่มีสินค้าต่ำกว่าจุดสั่งซื้อตามตัวกรองที่เลือก
          </p>
        ) : (
          <DataTable columns={columns} rows={list} rowKey={(r) => r.product.id} />
        )}
      </ChartCard>
    </div>
  );
}
