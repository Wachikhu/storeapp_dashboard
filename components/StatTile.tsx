export function StatTile({
  label,
  value,
  sublabel,
  accent,
}: {
  label: string;
  value: string;
  sublabel?: string;
  accent?: "good" | "warning" | "serious" | "critical";
}) {
  const accentColor = accent ? `var(--status-${accent})` : undefined;

  return (
    <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-1)] p-4">
      <p className="text-[13px] text-[var(--text-secondary)]">{label}</p>
      <p
        className="tabular-nums mt-1.5 text-[28px] font-semibold leading-none"
        style={{ color: accentColor ?? "var(--text-primary)" }}
      >
        {value}
      </p>
      {sublabel && (
        <p className="mt-1.5 text-[12px] text-[var(--text-muted)]">{sublabel}</p>
      )}
    </div>
  );
}
