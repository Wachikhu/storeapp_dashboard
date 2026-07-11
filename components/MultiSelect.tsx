"use client";

import { useEffect, useRef, useState } from "react";

type Option = { id: number; label: string };

export function MultiSelect({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: Option[];
  value: number[] | "all";
  onChange: (next: number[] | "all") => void;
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

  const isAll = value === "all";
  const selectedCount = isAll ? options.length : value.length;
  const summary = isAll || selectedCount === options.length
    ? "ทั้งหมด"
    : selectedCount === 0
      ? "ไม่เลือก"
      : selectedCount === 1
        ? options.find((o) => (value as number[]).includes(o.id))?.label
        : `เลือก ${selectedCount} รายการ`;

  function toggle(id: number) {
    const current = isAll ? options.map((o) => o.id) : value;
    const next = current.includes(id) ? current.filter((v) => v !== id) : [...current, id];
    onChange(next.length === options.length ? "all" : next);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--surface-1)] px-3 py-1.5 text-sm text-[var(--text-primary)] hover:border-[var(--baseline)]"
      >
        <span className="text-[var(--text-muted)]">{label}:</span>
        <span className="font-medium">{summary}</span>
        <svg width="10" height="10" viewBox="0 0 10 10" className="text-[var(--text-muted)]">
          <path d="M1.5 3.5L5 7l3.5-3.5" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-1 min-w-[200px] rounded-md border border-[var(--border-hairline)] bg-[var(--surface-1)] py-1 shadow-lg">
          <button
            type="button"
            onClick={() => onChange("all")}
            className="flex w-full items-center justify-between px-3 py-1.5 text-left text-sm text-[var(--text-primary)] hover:bg-[var(--gridline)]/40"
          >
            ทั้งหมด
            {isAll && <Check />}
          </button>
          <div className="my-1 border-t border-[var(--gridline)]" />
          {options.map((opt) => {
            const checked = isAll || value.includes(opt.id);
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => toggle(opt.id)}
                className="flex w-full items-center justify-between px-3 py-1.5 text-left text-sm text-[var(--text-primary)] hover:bg-[var(--gridline)]/40"
              >
                <span>{opt.label}</span>
                {checked && <Check />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" style={{ color: "var(--series-1)" }}>
      <path
        d="M3.5 8.5l3 3 6-6.5"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
