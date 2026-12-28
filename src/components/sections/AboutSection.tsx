import { portfolioConfig } from "@/config/portfolio";
import { BentoCard } from "@/components/ui/BentoCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

const profileSnapshot = [
  { label: "Institution", value: "Sri Eshwar College of Engineering" },
  { label: "Degree", value: "B.E. Computer Science and Engineering" },
  { label: "Academic Standing", value: "CGPA 8.23 / 10" },
  { label: "Expected Graduation", value: "2028" },
  { label: "Location", value: portfolioConfig.location },
  { label: "Internship", value: "Campus Aacharya (MERN Stack, Dec 2025)" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mt-20 space-y-8 sm:mt-24"
    >
      <SectionHeader
        id="about-heading"
        index="About"
        title="Background & Engineering Approach"
        subtitle="Computer Science undergraduate focused on dependable full-stack architectures, backend APIs, and applied ML."
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <BentoCard interactive className="flex cursor-default flex-col justify-between gap-5 lg:col-span-7">
            <h3 className="font-display text-xl font-bold leading-snug text-[var(--ink)] sm:text-2xl">
              {portfolioConfig.aboutHeadline}
            </h3>

            <div className="space-y-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              {portfolioConfig.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </BentoCard>

          <BentoCard interactive className="cursor-default border-t-2 border-t-[var(--accent)] lg:col-span-5">
            <div className="space-y-4">
              <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Academic &amp; Engineering Snapshot
              </p>

              <dl className="divide-y divide-[var(--border)]">
                {profileSnapshot.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col justify-between gap-1 py-3 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <dt className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                      {item.label}
                    </dt>
                    <dd className="text-sm font-medium text-[var(--ink)] sm:text-right">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </BentoCard>
        </div>
      </Reveal>
    </section>
  );
}
