import { Briefcase } from "lucide-react";
import { experiences } from "@/data/experience";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mt-20 space-y-8 sm:mt-24"
    >
      <SectionHeader
        id="experience-heading"
        index="Experience"
        title="Internship Experience"
        subtitle="Practical engineering experience delivering full-stack web software."
      />

      <Reveal>
        <ol className="space-y-5">
          {experiences.map((exp) => (
            <li key={exp.id}>
              <BentoCard interactive className="cursor-default">
                <div className="border-l-2 border-[var(--accent)] pl-5 sm:pl-6">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-bold text-[var(--ink)]">
                          {exp.company}
                        </h3>
                        <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-tabular text-xs font-semibold text-[var(--accent)]">
                          {exp.role}
                        </span>
                      </div>
                      <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                        {exp.location}
                      </p>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)]">
                      <Briefcase className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>{exp.dateRange}</span>
                    </div>
                  </div>

                  <div className="mt-5 rounded-[var(--radius-inner)] border border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-3">
                    <p className="font-mono-tabular text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Delivered Project
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--ink)] sm:text-base">
                      {exp.projectTitle}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {exp.contributions.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul
                    aria-label={`${exp.company} technologies used`}
                    className="mt-5 flex flex-wrap gap-1.5"
                  >
                    {exp.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="skill-badge rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono-tabular text-xs font-medium text-[var(--ink)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </BentoCard>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
