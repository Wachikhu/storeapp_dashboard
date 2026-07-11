"use client";

type Row = {
  label: string;
  value: string;
  colorVar: string;
};

export function ChartTooltip({
  active,
  title,
  rows,
}: {
  active?: boolean;
  title?: string;
  rows: Row[];
}) {
  if (!active || rows.length === 0) return null;

  return (
    <div className="rounded-md border border-[var(--border-hairline)] bg-[var(--surface-1)] px-3 py-2 text-[13px] shadow-lg">
      {title && (
        <p className="mb-1 font-medium text-[var(--text-secondary)]">{title}</p>
      )}
      <div className="flex flex-col gap-1">
        {rows.map((row, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className="inline-block h-0.5 w-3 shrink-0 rounded-full"
              style={{ background: `var(${row.colorVar})` }}
            />
            <span className="tabular-nums font-semibold text-[var(--text-primary)]">
              {row.value}
            </span>
            <span className="text-[var(--text-muted)]">{row.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
