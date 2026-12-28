"use client";

import { ChevronDown, ChevronUp } from "lucide-react";

interface PaginationControlsProps {
  visibleCount: number;
  totalCount: number;
  initialCount?: number;
  itemLabel: string;
  moreLabel: string;
  lessLabel?: string;
  onShowMore: () => void;
  onShowLess: () => void;
}

/**
 * Progressive "View More" / "Show Less" pagination controls for card grids.
 * Renders nothing when the filtered collection fits within `initialCount`.
 */
export function PaginationControls({
  visibleCount,
  totalCount,
  initialCount = 3,
  itemLabel,
  moreLabel,
  lessLabel = "Show Less",
  onShowMore,
  onShowLess,
}: PaginationControlsProps) {
  if (totalCount <= initialCount) {
    return null;
  }

  const hasMore = visibleCount < totalCount;

  return (
    <div className="mt-6 flex flex-col items-center gap-2.5 text-center">
      <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
        Showing {visibleCount} of {totalCount} {itemLabel}
      </p>

      <button
        type="button"
        onClick={hasMore ? onShowMore : onShowLess}
        className="control-interactive inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 font-mono-tabular text-xs font-semibold text-[var(--ink)] shadow-[var(--shadow-card)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] sm:text-sm"
      >
        <span>{hasMore ? moreLabel : lessLabel}</span>
        {hasMore ? (
          <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
        ) : (
          <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
