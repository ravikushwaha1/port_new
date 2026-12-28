import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface BentoCardProps extends Omit<ComponentPropsWithoutRef<"div">, "className"> {
  children: ReactNode;
  variant?: "default" | "sunk" | "inverse" | "accent";
  radius?: "standard" | "feature";
  interactive?: boolean;
  className?: string;
}

/**
 * Shared elevated card surface preserving component API compatibility
 * while applying the crisp 1px hairline + ambient depth design system.
 */
export function BentoCard({
  children,
  variant = "default",
  interactive = false,
  className,
  ...rest
}: BentoCardProps) {
  const variantClasses: Record<NonNullable<BentoCardProps["variant"]>, string> = {
    default: "bg-[var(--surface)] text-[var(--ink)] border-[var(--border)] shadow-[var(--shadow-card)]",
    sunk: "bg-[var(--surface-subtle)] text-[var(--ink)] border-[var(--border)]",
    inverse: "bg-[var(--inverse-bg)] text-[var(--inverse-ink)] border-[var(--border-strong)]",
    accent: "bg-[var(--accent-soft)] text-[var(--ink)] border-[var(--accent)]/30",
  };

  return (
    <div
      {...rest}
      className={cn(
        "rounded-[var(--radius-card)] border p-6 sm:p-7",
        variantClasses[variant],
        interactive && "surface-interactive",
        className
      )}
    >
      {children}
    </div>
  );
}
