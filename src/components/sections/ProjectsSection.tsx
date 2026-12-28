"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { PaginationControls } from "@/components/ui/PaginationControls";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import type { ProjectItem } from "@/types/portfolio";

type FilterCategory = "All" | ProjectItem["category"];

const PAGE_SIZE = 3;

const CATEGORIES: FilterCategory[] = [
  "All",
  "AI & Computer Vision",
  "Full-Stack",
  "Backend & Database",
  "Web Platform",
];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const visibleProjects = filteredProjects.slice(0, visibleCount);

  const handleCategoryChange = (category: FilterCategory) => {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  };

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, filteredProjects.length));
  };

  const handleShowLess = () => {
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mt-20 space-y-8 sm:mt-24"
    >
      <SectionHeader
        id="projects-heading"
        index="Projects"
        title="Selected Engineering Work"
        subtitle="Applications built across computer vision, MERN stack, Java Spring Boot, Python Django, and frontend web platforms."
        action={
          <div
            role="group"
            aria-label="Filter projects by domain"
            className="flex flex-wrap gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleCategoryChange(category)}
                  className={cn(
                    "control-interactive min-h-[40px] cursor-pointer rounded-lg border px-3 py-1.5 font-mono-tabular text-xs font-medium",
                    selected
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        }
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="surface-card surface-interactive group flex cursor-default flex-col overflow-hidden"
            >
              {/* Compact 16:9 Project Thumbnail (~205-225px height on desktop) */}
              <div className="relative aspect-video w-full max-h-[240px] shrink-0 overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)]">
                <Image
                  src={project.imageUrl}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                />
              </div>

              {/* Balanced Project Details */}
              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-[11px]">
                    <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-[var(--accent)]">
                      {project.category}
                    </span>
                    {project.context ? (
                      <span className="text-[var(--ink-muted)]">{project.context}</span>
                    ) : null}
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {project.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-3.5 pt-1">
                  <ul
                    aria-label={`${project.title} technologies`}
                    className="flex flex-wrap gap-1.5"
                  >
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium text-[var(--ink-muted)]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {(project.githubUrl || project.liveUrl) && (
                    <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-3.5">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} source code on GitHub`}
                          className="control-interactive inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3.5 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent)]"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      ) : null}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open live demo for ${project.title}`}
                          className="control-interactive group/demo inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 font-mono-tabular text-xs font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover/demo:translate-x-0.5 motion-safe:group-hover/demo:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : null}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <PaginationControls
          visibleCount={visibleProjects.length}
          totalCount={filteredProjects.length}
          initialCount={PAGE_SIZE}
          itemLabel="projects"
          moreLabel="View More Projects"
          onShowMore={handleShowMore}
          onShowLess={handleShowLess}
        />
      </Reveal>
    </section>
  );
}
