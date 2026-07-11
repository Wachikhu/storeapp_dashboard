"use client";

import { createContext, useContext, useMemo, useState } from "react";
import type { DashboardData } from "@/lib/types";
import { defaultFilters, type FilterState } from "@/lib/filters";
import { deriveDashboard, type Derived } from "@/lib/derive";

type DashboardContextValue = {
  data: DashboardData;
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  derived: Derived;
};

const DashboardContext = createContext<DashboardContextValue | null>(null);

export function DashboardProvider({
  data,
  children,
}: {
  data: DashboardData;
  children: React.ReactNode;
}) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const derived = useMemo(() => deriveDashboard(data, filters), [data, filters]);

  const value = useMemo(
    () => ({ data, filters, setFilters, derived }),
    [data, filters, derived]
  );

  return <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>;
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error("useDashboard must be used within DashboardProvider");
  return ctx;
}
