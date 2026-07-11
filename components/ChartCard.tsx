export function ChartCard({
  title,
  subtitle,
  children,
  className,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-1)] p-4 ${className ?? ""}`}
    >
      <div className="mb-3">
        <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">{title}</h3>
        {subtitle && <p className="text-[12px] text-[var(--text-muted)]">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}
