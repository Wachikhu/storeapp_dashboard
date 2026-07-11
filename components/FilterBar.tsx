"use client";

import { useDashboard } from "./DashboardProvider";
import { MultiSelect } from "./MultiSelect";
import { DateRangeSelect } from "./DateRangeSelect";
import { defaultFilters } from "@/lib/filters";

export function FilterBar() {
  const { data, filters, setFilters } = useDashboard();

  const isDefault =
    filters.warehouseIds === "all" &&
    filters.categoryIds === "all" &&
    filters.supplierIds === "all" &&
    filters.datePreset === defaultFilters.datePreset;

  return (
    <div className="sticky top-16 z-40 border-b border-[var(--border-hairline)] bg-[var(--surface-1)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-2 px-6 py-2.5">
        <DateRangeSelect
          value={filters.datePreset}
          onChange={(datePreset) => setFilters((f) => ({ ...f, datePreset }))}
        />
        <MultiSelect
          label="คลังสินค้า"
          options={data.warehouses.map((w) => ({ id: w.id, label: w.warehouseName }))}
          value={filters.warehouseIds}
          onChange={(warehouseIds) => setFilters((f) => ({ ...f, warehouseIds }))}
        />
        <MultiSelect
          label="หมวดหมู่"
          options={data.categories.map((c) => ({ id: c.id, label: c.categoryName }))}
          value={filters.categoryIds}
          onChange={(categoryIds) => setFilters((f) => ({ ...f, categoryIds }))}
        />
        <MultiSelect
          label="ซัพพลายเออร์"
          options={data.suppliers.map((s) => ({ id: s.id, label: s.supplierName }))}
          value={filters.supplierIds}
          onChange={(supplierIds) => setFilters((f) => ({ ...f, supplierIds }))}
        />

        {!isDefault && (
          <button
            type="button"
            onClick={() => setFilters(defaultFilters)}
            className="ml-1 text-sm text-[var(--text-muted)] underline decoration-dotted hover:text-[var(--text-primary)]"
          >
            ล้างตัวกรอง
          </button>
        )}
      </div>
    </div>
  );
}
