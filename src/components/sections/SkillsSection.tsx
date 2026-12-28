import { skillCategories } from "@/data/skills";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TechIcon } from "@/components/ui/TechIcon";
import { cn } from "@/lib/cn";

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mt-20 space-y-8 sm:mt-24"
    >
      <SectionHeader
        id="skills-heading"
        index="Technical Skills"
        title="Tools, Languages & Foundations"
        subtitle="Organized across programming languages, full-stack web frameworks, databases, ML libraries, developer tools, and CS fundamentals."
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const isFundamentals = category.id === "fundamentals";
            return (
              <BentoCard
                key={category.id}
                interactive
                className={cn(
                  "flex cursor-default flex-col gap-5",
                  isFundamentals && "md:col-span-2 lg:col-span-3"
                )}
              >
                <div className={cn("space-y-1.5", !isFundamentals && "md:min-h-[64px]")}>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    {category.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                    {category.description}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="skill-badge inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-2 text-xs font-medium text-[var(--ink)]"
                    >
                      <TechIcon
                        iconKey={item.iconKey}
                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                      />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </BentoCard>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
