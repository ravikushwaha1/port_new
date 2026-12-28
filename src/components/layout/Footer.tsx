import { ArrowUpRight } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { navigationItems } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--surface)] sm:mt-24">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)] py-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] font-display text-sm font-bold text-[var(--on-accent)]">
                {portfolioConfig.initials}
              </span>
              <div>
                <p className="font-display font-semibold text-[var(--ink)]">
                  {portfolioConfig.name}
                </p>
                <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                  {portfolioConfig.title} · {portfolioConfig.location}
                </p>
              </div>
            </div>
            <p className="max-w-[48ch] text-sm text-[var(--ink-muted)]">
              Built with Next.js, TypeScript, Tailwind CSS, and Motion. Engineered for clarity,
              accessibility, and straightforward maintainability.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div className="space-y-2.5">
              <p className="font-mono-tabular text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Sections
              </p>
              <ul className="space-y-1.5 text-sm">
                {navigationItems.slice(0, 5).map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="inline-block py-0.5 text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-mono-tabular text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Credentials
              </p>
              <ul className="space-y-1.5 text-sm">
                {navigationItems.slice(5).map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className="inline-block py-0.5 text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 space-y-2.5 sm:col-span-1">
              <p className="font-mono-tabular text-xs uppercase tracking-wider text-[var(--ink-muted)]">
                Profiles
              </p>
              <ul className="space-y-1.5 text-sm">
                {portfolioConfig.social.map((link) => {
                  const isExternal = link.href.startsWith("http");
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-1 py-0.5 text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)] hover:underline underline-offset-4"
                      >
                        <span>{link.label}</span>
                        {isExternal ? (
                          <ArrowUpRight
                            className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[var(--border)] pt-6 font-mono-tabular text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p>© {year} {portfolioConfig.name}. All rights reserved.</p>
          <a
            href={`mailto:${portfolioConfig.email}`}
            className="underline decoration-[var(--accent)]/40 underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
          >
            {portfolioConfig.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
