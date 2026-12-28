import { ArrowUpRight, Trophy } from "lucide-react";
import { achievements } from "@/data/achievements";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CompetitionsSection() {
  // Group entries chronologically (newest year first: 2026 -> 2025 -> 2024)
  const years = [...new Set(achievements.map((item) => item.year))].sort(
    (a, b) => b - a
  );

  return (
    <section
      id="achievements"
      aria-labelledby="competitions-heading"
      className="mt-20 space-y-6 sm:mt-24"
    >
      <SectionHeader
        id="competitions-heading"
        index="Competitions"
        title="Competitions"
        subtitle="Verified hackathon awards, engineering sprints, and competitive programming contests in descending chronological order."
      />

      <Reveal>
        <div className="space-y-5">
          {years.map((year) => {
            const itemsForYear = achievements.filter((item) => item.year === year);

            return (
              <div key={year} className="space-y-2.5">
                {/* Subtle timeline year divider */}
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono-tabular text-xs font-semibold text-[var(--accent)]">
                    {year}
                  </span>
                  <div className="h-px flex-1 bg-[var(--border)]" aria-hidden="true" />
                </div>

                <ol className="space-y-2.5">
                  {itemsForYear.map((item) => (
                    <li key={item.id}>
                      <BentoCard
                        interactive
                        className="cursor-default px-4 py-3.5 sm:px-5 sm:py-4"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                          <div className="flex min-w-0 flex-1 flex-col gap-2 md:flex-row md:items-start md:gap-5">
                            {/* Compact Metadata Column */}
                            <div className="flex shrink-0 flex-wrap items-center gap-2 md:w-44 md:flex-col md:items-start md:gap-1">
                              <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono-tabular text-[11px] font-semibold text-[var(--accent)]">
                                <Trophy className="h-3 w-3 shrink-0" aria-hidden="true" />
                                <span>{item.outcome}</span>
                              </span>
                              <span className="font-mono-tabular text-[11px] text-[var(--ink-muted)]">
                                {item.date}
                              </span>
                            </div>

                            {/* Compact Title, Organization & Description */}
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <h3 className="font-display text-base font-bold leading-snug text-[var(--ink)]">
                                  {item.title}
                                </h3>
                                <span className="font-mono-tabular text-xs text-[var(--ink-muted)] sm:before:mr-2 sm:before:content-['·']">
                                  {item.organizer}
                                </span>
                              </div>
                              <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          {item.repoUrl ? (
                            <a
                              href={item.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="control-interactive group/repo inline-flex min-h-[36px] shrink-0 items-center gap-1.5 self-start rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)] sm:self-center"
                            >
                              <span>Repository</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover/repo:translate-x-0.5 motion-safe:group-hover/repo:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                        </div>
                      </BentoCard>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
