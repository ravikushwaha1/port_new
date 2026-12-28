import { GraduationCap } from "lucide-react";
import { educationHistory } from "@/data/education";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="mt-20 space-y-8 sm:mt-24"
    >
      <SectionHeader
        id="education-heading"
        index="Education"
        title="Academic Timeline"
        subtitle="Formal computer science and higher secondary foundation."
      />

      <Reveal>
        <ol className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {educationHistory.map((edu) => (
            <li key={edu.id} className="flex">
              <BentoCard
                interactive
                data-accent-rail="left"
                className="flex w-full cursor-default flex-col justify-between gap-4 border-l-2 border-l-[var(--accent)]"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono-tabular text-xs font-medium text-[var(--ink)]">
                      <GraduationCap
                        className="h-3.5 w-3.5 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{edu.period}</span>
                    </span>
                    <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono-tabular text-xs font-semibold text-[var(--accent)]">
                      {edu.gradeLabel}: {edu.gradeValue}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                      {edu.institution}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--ink)]">
                      {edu.degree}
                    </p>
                    <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                      {edu.location}
                    </p>
                  </div>
                </div>

                {edu.notes ? (
                  <p className="border-t border-[var(--border)] pt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {edu.notes}
                  </p>
                ) : null}
              </BentoCard>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
