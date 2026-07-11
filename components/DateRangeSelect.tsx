"use client";

import { useEffect, useRef, useState } from "react";
import type { DatePreset } from "@/lib/filters";

const PRESETS: { value: DatePreset; label: string }[] = [
  { value: "7", label: "7 วันล่าสุด" },
  { value: "30", label: "30 วันล่าสุด" },
  { value: "90", label: "90 วันล่าสุด" },
  { value: "all", label: "ทั้งหมด" },
];

export function DateRangeSelect({
  value,
  onChange,
}: {
  value: DatePreset;
  onChange: (v: DatePreset) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const current = PRESETS.find((p) => p.value === value);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-1)] px-3 py-1.5 text-sm text-[var(--text-primary)] hover:border-[var(--baseline)]"
      >
        <span className="text-[var(--text-muted)]">ช่วงเวลา:</span>
        <span className="font-medium">{current?.label}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" className="text-[var(--text-muted)]">
          <path d="M1.5 3.5L5 7l3.5-3.5" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1 min-w-[180px] rounded-md border border-[var(--border-hairline)] bg-[var(--surface-1)] py-1 shadow-lg">
          {PRESETS.map((p) => (
            <button
              key={p.value}
              type="button"
              onClick={() => {
                onChange(p.value);
                setOpen(false);
              }}
              className="flex w-full items-center justify-between px-3 py-1.5 text-left text-sm text-[var(--text-primary)] hover:bg-[var(--gridline)]/40"
            >
              {p.label}
              {p.value === value && (
                <svg width="16" height="16" viewBox="0 0 16 16" style={{ color: "var(--series-1)" }}>
                  <path d="M3.5 8.5l3 3 6-6.5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
