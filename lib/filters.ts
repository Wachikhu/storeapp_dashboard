export type DatePreset = "7" | "30" | "90" | "all";

export type FilterState = {
  warehouseIds: number[] | "all";
  categoryIds: number[] | "all";
  supplierIds: number[] | "all";
  datePreset: DatePreset;
};

export const defaultFilters: FilterState = {
  warehouseIds: "all",
  categoryIds: "all",
  supplierIds: "all",
  datePreset: "90",
};

export function dateRangeForPreset(preset: DatePreset): { from: Date | null; to: Date } {
  const to = new Date();
  if (preset === "all") return { from: null, to };
  const days = Number(preset);
  const from = new Date(to);
  from.setDate(from.getDate() - days);
  return { from, to };
}
