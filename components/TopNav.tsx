"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/overview", label: "ภาพรวม", labelEn: "Overview" },
  { href: "/stock-value", label: "มูลค่าสต็อก", labelEn: "Stock Value" },
  { href: "/low-stock", label: "สินค้าใกล้หมด", labelEn: "Low Stock" },
  { href: "/movements", label: "การเคลื่อนไหว", labelEn: "Movements" },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-[var(--border-hairline)] bg-[var(--surface-1)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--surface-1)]/80">
      <div className="mx-auto flex h-full max-w-[1400px] items-center gap-8 px-6">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-md text-sm font-semibold text-white"
            style={{ background: "var(--series-1)" }}
          >
            S
          </span>
          <div className="leading-tight">
            <p className="text-[15px] font-semibold text-[var(--text-primary)]">
              Stock Executive Dashboard
            </p>
            <p className="text-[11px] text-[var(--text-muted)]">
              ระบบติดตามสต็อกสินค้า
            </p>
          </div>
        </div>

        <nav className="flex h-full items-stretch gap-1">
          {TABS.map((tab) => {
            const active = pathname?.startsWith(tab.href);
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={`relative flex items-center px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
                <span
                  className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full transition-opacity ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                  style={{ background: "var(--series-1)" }}
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
