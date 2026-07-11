import type { DashboardData, Movement, Product } from "./types";
import { dateRangeForPreset, type FilterState } from "./filters";

function signedQty(m: Pick<Movement, "movementType" | "quantity">): number {
  if (m.movementType === "OUT") return -m.quantity;
  return m.quantity; // IN and ADJUST already carry the correct sign
}

export type Balance = {
  productId: number;
  warehouseId: number;
  qty: number;
  value: number;
};

export type ProductTotal = {
  product: Product;
  qty: number;
  value: number;
};

export type TrendPoint = {
  date: string;
  in: number;
  out: number;
};

export type TopMover = {
  productId: number;
  productName: string;
  qty: number;
};

export type Derived = {
  filteredProducts: Product[];
  includedWarehouseIds: number[];
  balances: Balance[];
  productTotals: ProductTotal[];
  totalStockValue: number;
  totalSkus: number;
  lowStockList: ProductTotal[];
  valueByWarehouse: { warehouseId: number; warehouseName: string; value: number }[];
  valueByCategory: { categoryId: number; categoryName: string; value: number }[];
  trend: TrendPoint[];
  topMovers: TopMover[];
  totalMovementVolume: number;
};

export function deriveDashboard(data: DashboardData, filters: FilterState): Derived {
  const { products, movements, warehouses, categories } = data;

  const includedWarehouseIds =
    filters.warehouseIds === "all" ? warehouses.map((w) => w.id) : filters.warehouseIds;
  const warehouseSet = new Set(includedWarehouseIds);

  const filteredProducts = products.filter((p) => {
    if (filters.categoryIds !== "all" && (p.categoryId === null || !filters.categoryIds.includes(p.categoryId)))
      return false;
    if (filters.supplierIds !== "all" && (p.supplierId === null || !filters.supplierIds.includes(p.supplierId)))
      return false;
    return true;
  });
  const productMap = new Map(filteredProducts.map((p) => [p.id, p]));

  // Scoped movements: within product/warehouse scope, ALL dates (used for current on-hand balance).
  const scopedMovements = movements.filter(
    (m) => productMap.has(m.productId) && warehouseSet.has(m.warehouseId)
  );

  const balanceMap = new Map<string, Balance>();
  for (const m of scopedMovements) {
    const key = `${m.productId}:${m.warehouseId}`;
    const existing = balanceMap.get(key);
    const qtyDelta = signedQty(m);
    const product = productMap.get(m.productId)!;
    if (existing) {
      existing.qty += qtyDelta;
      existing.value += qtyDelta * product.costPrice;
    } else {
      balanceMap.set(key, {
        productId: m.productId,
        warehouseId: m.warehouseId,
        qty: qtyDelta,
        value: qtyDelta * product.costPrice,
      });
    }
  }
  const balances = Array.from(balanceMap.values());

  const productTotals: ProductTotal[] = filteredProducts.map((product) => {
    const rows = balances.filter((b) => b.productId === product.id);
    const qty = rows.reduce((s, r) => s + r.qty, 0);
    const value = rows.reduce((s, r) => s + r.value, 0);
    return { product, qty, value };
  });

  const totalStockValue = productTotals.reduce((s, r) => s + r.value, 0);
  const totalSkus = filteredProducts.length;

  const lowStockList = productTotals
    .filter((r) => r.product.reorderPoint > 0 && r.qty < r.product.reorderPoint)
    .sort((a, b) => a.qty - a.product.reorderPoint - (b.qty - b.product.reorderPoint));

  const warehouseValueMap = new Map<number, number>();
  for (const b of balances) warehouseValueMap.set(b.warehouseId, (warehouseValueMap.get(b.warehouseId) ?? 0) + b.value);
  const valueByWarehouse = warehouses
    .filter((w) => warehouseSet.has(w.id))
    .map((w) => ({ warehouseId: w.id, warehouseName: w.warehouseName, value: warehouseValueMap.get(w.id) ?? 0 }));

  const categoryValueMap = new Map<number, number>();
  for (const r of productTotals) {
    if (r.product.categoryId === null) continue;
    categoryValueMap.set(r.product.categoryId, (categoryValueMap.get(r.product.categoryId) ?? 0) + r.value);
  }
  const valueByCategory = categories
    .filter((c) => categoryValueMap.has(c.id))
    .map((c) => ({ categoryId: c.id, categoryName: c.categoryName, value: categoryValueMap.get(c.id) ?? 0 }));

  // Date-scoped movements: additionally bounded by the date-range preset (used for trend/volume charts).
  const { from } = dateRangeForPreset(filters.datePreset);
  const dateScoped = scopedMovements.filter((m) => {
    if (!from) return true;
    return new Date(m.movementDate) >= from;
  });

  const trendMap = new Map<string, TrendPoint>();
  for (const m of dateScoped) {
    if (m.movementType === "ADJUST") continue;
    const day = m.movementDate.slice(0, 10);
    const point = trendMap.get(day) ?? { date: day, in: 0, out: 0 };
    if (m.movementType === "IN") point.in += m.quantity;
    else point.out += m.quantity;
    trendMap.set(day, point);
  }
  const trend = Array.from(trendMap.values()).sort((a, b) => a.date.localeCompare(b.date));

  const topMoverMap = new Map<number, number>();
  for (const m of dateScoped) {
    if (m.movementType !== "OUT") continue;
    topMoverMap.set(m.productId, (topMoverMap.get(m.productId) ?? 0) + m.quantity);
  }
  const topMovers: TopMover[] = Array.from(topMoverMap.entries())
    .map(([productId, qty]) => ({ productId, productName: productMap.get(productId)?.productName ?? "?", qty }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 8);

  const totalMovementVolume = dateScoped
    .filter((m) => m.movementType !== "ADJUST")
    .reduce((s, m) => s + m.quantity, 0);

  return {
    filteredProducts,
    includedWarehouseIds,
    balances,
    productTotals,
    totalStockValue,
    totalSkus,
    lowStockList,
    valueByWarehouse,
    valueByCategory,
    trend,
    topMovers,
    totalMovementVolume,
  };
}
