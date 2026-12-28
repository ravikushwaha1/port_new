"use client";

import { useEffect, useId, useRef } from "react";
import { Eye, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { cn } from "@/lib/cn";
import { isValidResumeFileUrl } from "@/lib/resume";
import type { NavItem, SectionId } from "@/types/portfolio";

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
  activeSection: SectionId;
}

export function MobileNavDrawer({
  open,
  onClose,
  items,
  activeSection,
}: MobileNavDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);
  const hasResumeUrl = isValidResumeFileUrl(portfolioConfig.resumeUrl);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const handleNavClick = (href: string) => {
    onClose();
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  };

  return (
    <dialog
      id="mobile-nav-dialog"
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        pressedOutsideRef.current = isOutside(e, dialog);
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (pressedOutsideRef.current && isOutside(e, dialog)) {
          onClose();
        }
        pressedOutsideRef.current = false;
      }}
      className="native-modal ml-auto mr-0 my-0 h-dvh max-h-none w-[min(88vw,360px)] max-w-none border-l border-[var(--border)] bg-[var(--surface)] p-0 text-[var(--ink)]"
    >
      <div className="flex h-full flex-col justify-between p-5">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] font-display text-sm font-bold text-[var(--on-accent)]">
                {portfolioConfig.initials}
              </span>
              <div>
                <h1 id={titleId} className="text-sm font-semibold text-[var(--ink)]">
                  Navigation
                </h1>
                <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                  {portfolioConfig.name}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              autoFocus
              aria-label="Close navigation menu"
              className="control-interactive inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink)] hover:border-[var(--border-strong)]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile sections">
            <ul className="space-y-1">
              {items.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      className={cn(
                        "nav-link-interactive flex min-h-[44px] items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-medium",
                        isActive
                          ? "border-[var(--accent)]/30 bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                          : "border-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono-tabular text-xs opacity-70">
                        0{idx + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="space-y-2.5 border-t border-[var(--border)] pt-4">
          {hasResumeUrl ? (
            <a
              href={portfolioConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="control-interactive inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Resume</span>
              <span className="visually-hidden"> (opens in new tab)</span>
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="inline-flex min-h-[46px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--ink-muted)]"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Resume Unavailable</span>
            </span>
          )}

          <p className="pt-1 text-center font-mono-tabular text-xs text-[var(--ink-muted)]">
            {portfolioConfig.location}
          </p>
        </div>
      </div>
    </dialog>
  );
}
