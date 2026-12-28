"use client";

import { useMemo, useState } from "react";
import { Eye, Menu } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { navigationItems } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";
import { isValidResumeFileUrl } from "@/lib/resume";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const sectionIds = useMemo(() => navigationItems.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const hasResumeUrl = isValidResumeFileUrl(portfolioConfig.resumeUrl);

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only fixed top-3 left-3 z-50 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color-mix(in_oklab,var(--bg)_88%,transparent)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[var(--container-max)] items-center justify-between gap-2 px-[var(--container-pad)]">
          <a
            href="#home"
            className="group inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-lg pr-1.5 transition-colors hover:text-[var(--accent)]"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] font-display text-sm font-bold text-[var(--on-accent)] transition-colors group-hover:bg-[var(--accent-hover)]">
              {portfolioConfig.initials}
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
              {portfolioConfig.name}
            </span>
          </a>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {navigationItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "nav-link-interactive inline-flex min-h-[38px] items-center rounded-md border px-2 py-1.5 text-[13px] font-medium whitespace-nowrap xl:px-2.5",
                        isActive
                          ? "border-[var(--accent)]/30 bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                          : "border-transparent text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />

            {hasResumeUrl ? (
              <a
                href={portfolioConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="control-interactive hidden sm:inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--on-accent)] whitespace-nowrap hover:bg-[var(--accent-hover)]"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Resume</span>
                <span className="visually-hidden"> (opens in new tab)</span>
              </a>
            ) : (
              <span
                aria-disabled="true"
                className="hidden sm:inline-flex min-h-[42px] cursor-not-allowed items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs font-medium text-[var(--ink-muted)] whitespace-nowrap"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume Unavailable</span>
              </span>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-dialog"
              className="control-interactive inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNavDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={navigationItems}
        activeSection={activeSection}
      />
    </>
  );
}
