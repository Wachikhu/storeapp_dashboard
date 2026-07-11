import { getPool } from "./db";
import type {
  Category,
  DashboardData,
  Movement,
  Product,
  Supplier,
  Warehouse,
} from "./types";

export async function getDashboardData(): Promise<DashboardData> {
  const pool = getPool();

  const [categoriesRes, warehousesRes, suppliersRes, productsRes, movementsRes] =
    await Promise.all([
      pool.query(`SELECT id, category_name FROM categories ORDER BY category_name`),
      pool.query(`SELECT id, warehouse_name, location FROM warehouses ORDER BY warehouse_name`),
      pool.query(`SELECT id, supplier_name FROM suppliers ORDER BY supplier_name`),
      pool.query(`
        SELECT
          p.id, p.sku, p.product_name, p.category_id, c.category_name,
          u.unit_abbr, p.supplier_id, s.supplier_name,
          p.cost_price, p.selling_price, p.reorder_point
        FROM products p
        LEFT JOIN categories c ON c.id = p.category_id
        LEFT JOIN units u ON u.id = p.unit_id
        LEFT JOIN suppliers s ON s.id = p.supplier_id
        WHERE p.is_active = true
        ORDER BY p.product_name
      `),
      pool.query(`
        SELECT id, product_id, warehouse_id, movement_type, quantity, reference_no, movement_date
        FROM stock_movements
        ORDER BY movement_date
      `),
    ]);

  const categories: Category[] = categoriesRes.rows.map((r) => ({
    id: r.id,
    categoryName: r.category_name,
  }));

  const warehouses: Warehouse[] = warehousesRes.rows.map((r) => ({
    id: r.id,
    warehouseName: r.warehouse_name,
    location: r.location,
  }));

  const suppliers: Supplier[] = suppliersRes.rows.map((r) => ({
    id: r.id,
    supplierName: r.supplier_name,
  }));

  const products: Product[] = productsRes.rows.map((r) => ({
    id: r.id,
    sku: r.sku,
    productName: r.product_name,
    categoryId: r.category_id,
    categoryName: r.category_name,
    unitAbbr: r.unit_abbr,
    supplierId: r.supplier_id,
    supplierName: r.supplier_name,
    costPrice: Number(r.cost_price),
    sellingPrice: Number(r.selling_price),
    reorderPoint: Number(r.reorder_point),
  }));

  const movements: Movement[] = movementsRes.rows.map((r) => ({
    id: Number(r.id),
    productId: r.product_id,
    warehouseId: r.warehouse_id,
    movementType: r.movement_type,
    quantity: Number(r.quantity),
    referenceNo: r.reference_no,
    movementDate: new Date(r.movement_date).toISOString(),
  }));

  return { categories, warehouses, suppliers, products, movements };
}
