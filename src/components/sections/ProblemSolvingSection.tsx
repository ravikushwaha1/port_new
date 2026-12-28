import { ArrowUpRight, Code2 } from "lucide-react";
import { codingProfiles } from "@/data/achievements";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProblemSolvingSection() {
  return (
    <section
      id="problem-solving"
      aria-labelledby="problem-solving-heading"
      className="mt-20 space-y-6 sm:mt-24"
    >
      <SectionHeader
        id="problem-solving-heading"
        index="Coding Profiles"
        title="Problem Solving"
        subtitle="Verified competitive coding profile links and resume-reported problem-solving milestones (static snapshot)."
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {codingProfiles.map((profile) => {
            const inner = (
              <>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                      <Code2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                      <h3 className="font-display text-base font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                        {profile.platform}
                      </h3>
                      {profile.handle ? (
                        <p className="truncate font-mono-tabular text-xs text-[var(--ink-muted)]">
                          {profile.handle}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {profile.url ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono-tabular text-[11px] font-medium text-[var(--ink-muted)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)]">
                      <span>Profile</span>
                      <ArrowUpRight
                        className="h-3 w-3 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-[var(--border)] pt-2.5">
                  <p className="shrink-0 font-mono-tabular text-2xl font-bold text-[var(--accent)]">
                    {profile.solvedCount}
                  </p>
                  <p className="text-xs leading-snug text-[var(--ink-muted)]">
                    {profile.note}
                  </p>
                </div>
              </>
            );

            return profile.url ? (
              <a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.platform} profile (${profile.solvedCount} problems, opens in new tab)`}
                className="surface-card surface-interactive group flex h-full cursor-pointer flex-col justify-between gap-2.5 p-4 sm:px-5 sm:py-4"
              >
                {inner}
              </a>
            ) : (
              <div
                key={profile.id}
                className="surface-card flex h-full flex-col justify-between gap-2.5 p-4 sm:px-5 sm:py-4"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
