export type Category = {
  id: number;
  categoryName: string;
};

export type Warehouse = {
  id: number;
  warehouseName: string;
  location: string | null;
};

export type Supplier = {
  id: number;
  supplierName: string;
};

export type Product = {
  id: number;
  sku: string;
  productName: string;
  categoryId: number | null;
  categoryName: string | null;
  unitAbbr: string | null;
  supplierId: number | null;
  supplierName: string | null;
  costPrice: number;
  sellingPrice: number;
  reorderPoint: number;
};

export type MovementType = "IN" | "OUT" | "ADJUST";

export type Movement = {
  id: number;
  productId: number;
  warehouseId: number;
  movementType: MovementType;
  quantity: number;
  referenceNo: string | null;
  movementDate: string; // ISO date string
};

export type DashboardData = {
  categories: Category[];
  warehouses: Warehouse[];
  suppliers: Supplier[];
  products: Product[];
  movements: Movement[];
};
