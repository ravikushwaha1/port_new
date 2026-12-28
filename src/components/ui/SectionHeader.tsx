import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  id: string;
  index: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

export function SectionHeader({
  id,
  index,
  title,
  subtitle,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-start justify-between gap-5 border-b border-[var(--border)] pb-6 lg:flex-row lg:items-end",
        className
      )}
    >
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span
            className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            aria-hidden="true"
          />
          <p className="font-mono-tabular text-xs font-medium uppercase tracking-widest text-[var(--accent)]">
            {index}
          </p>
        </div>
        <h2
          id={id}
          className="font-display text-[clamp(1.75rem,1.35rem+1.7vw,2.625rem)] font-bold text-[var(--ink)] text-balance"
        >
          {title}
        </h2>
        {subtitle ? (
          <p className="max-w-[64ch] text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base text-pretty">
            {subtitle}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
