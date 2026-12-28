"use client";

import { useState } from "react";
import {
  ArrowRight,
  Code2,
  Download,
  Eye,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { portfolioConfig } from "@/config/portfolio";
import { getGoogleDriveDownloadUrl, isValidResumeFileUrl } from "@/lib/resume";

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  const hasProfilePhoto =
    portfolioConfig.profileImageUrl.trim().length > 0 && !imgError;

  const hasResumeUrl = isValidResumeFileUrl(portfolioConfig.resumeUrl);
  const resumeDownloadUrl = getGoogleDriveDownloadUrl(portfolioConfig.resumeUrl);

  const githubLink = portfolioConfig.social.find((s) => s.id === "github");
  const linkedinLink = portfolioConfig.social.find((s) => s.id === "linkedin");
  const leetcodeLink = portfolioConfig.social.find((s) => s.id === "leetcode");

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="pt-10 pb-6 sm:pt-14 sm:pb-10"
    >
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Primary Identity & Actions */}
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-1 font-mono-tabular text-xs font-medium text-[var(--accent)]">
              <span
                className="h-2 w-2 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              {portfolioConfig.availabilityBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono-tabular text-xs text-[var(--ink-muted)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {portfolioConfig.location}
            </span>
          </div>

          <div className="space-y-3">
            <p className="font-mono-tabular text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
              {portfolioConfig.title}
            </p>
            <h1 className="font-display text-[clamp(2.75rem,1.9rem+3.4vw,4.5rem)] font-bold tracking-tight text-[var(--ink)]">
              {portfolioConfig.name}
            </h1>
            <p className="max-w-[58ch] text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {portfolioConfig.heroSummary}
            </p>
          </div>

          {/* Technical Interests Chips */}
          <ul
            aria-label="Technical focus areas"
            className="flex flex-wrap gap-2"
          >
            {portfolioConfig.technicalInterests.map((interest) => (
              <li
                key={interest}
                className="skill-badge rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)]"
              >
                {interest}
              </li>
            ))}
          </ul>

          {/* Primary Navigation & Google Drive Resume Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className="control-interactive group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
            >
              <span>View Projects</span>
              <ArrowRight
                className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="control-interactive inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Contact Me</span>
            </a>

            <span
              className="hidden h-6 w-px bg-[var(--border)] sm:inline-block"
              aria-hidden="true"
            />

            <div className="flex items-center gap-2.5">
              {hasResumeUrl ? (
                <a
                  href={portfolioConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="control-interactive inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--ink)] whitespace-nowrap hover:border-[var(--accent)] hover:text-[var(--accent)] sm:px-4 sm:text-sm"
                >
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>View Resume</span>
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex min-h-[46px] cursor-not-allowed items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-xs font-medium text-[var(--ink-muted)] whitespace-nowrap sm:px-4 sm:text-sm"
                >
                  <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Resume Unavailable</span>
                </span>
              )}

              {resumeDownloadUrl ? (
                <a
                  href={resumeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="control-interactive inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3.5 py-2.5 text-xs font-semibold text-[var(--accent)] whitespace-nowrap hover:bg-[var(--accent)] hover:text-[var(--on-accent)] sm:px-4 sm:text-sm"
                >
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              ) : null}
            </div>
          </div>

          {/* Verified Social & Coding Links */}
          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            {githubLink ? (
              <a
                href={githubLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="control-interactive inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono-tabular text-xs font-medium text-[var(--ink-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--ink)]"
              >
                <Github className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : null}

            {linkedinLink ? (
              <a
                href={linkedinLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="control-interactive inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono-tabular text-xs font-medium text-[var(--ink-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--ink)]"
              >
                <Linkedin className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            ) : null}

            {leetcodeLink ? (
              <a
                href={leetcodeLink.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode profile"
                className="control-interactive inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono-tabular text-xs font-medium text-[var(--ink-muted)] hover:border-[var(--accent)]/50 hover:text-[var(--ink)]"
              >
                <Code2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>LeetCode</span>
              </a>
            ) : null}
          </div>
        </div>

        {/* Right: Structured Engineer Profile Card + Portrait Slot */}
        <div className="lg:col-span-5">
          <div className="surface-card surface-interactive mx-auto max-w-[380px] cursor-default overflow-hidden lg:ml-auto lg:mr-0">
            <div className="p-4 pb-0">
              <div className="relative aspect-[4/4] w-full overflow-hidden rounded-[var(--radius-inner)] border border-[var(--border)] bg-[var(--surface-subtle)]">
                {hasProfilePhoto ? (
                  // Standard <img> allows any URL or local path pasted into src/config/portfolio.ts without next.config host changes.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={portfolioConfig.profileImageUrl}
                    alt={portfolioConfig.profileImageAlt}
                    loading="eager"
                    decoding="async"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={`${portfolioConfig.name} profile placeholder`}
                    className="relative flex h-full w-full flex-col items-center justify-center p-6"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 35%, var(--accent-soft), transparent 70%)",
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="flex h-28 w-28 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-[var(--shadow-card)]"
                    >
                      <span className="font-display text-5xl font-bold tracking-tight text-[var(--ink)]">
                        {portfolioConfig.initials}
                      </span>
                    </div>
                    <p
                      aria-hidden="true"
                      className="mt-4 font-mono-tabular text-xs font-medium text-[var(--ink-muted)]"
                    >
                      {portfolioConfig.name} · {portfolioConfig.title}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <dl className="divide-y divide-[var(--border)] px-5 py-4 text-xs">
              <div className="flex items-center justify-between gap-4 py-2.5 first:pt-1">
                <dt className="font-mono-tabular text-[var(--ink-muted)]">Institution</dt>
                <dd className="text-right font-medium text-[var(--ink)]">
                  Sri Eshwar College of Engineering
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="font-mono-tabular text-[var(--ink-muted)]">Program</dt>
                <dd className="text-right font-medium text-[var(--ink)]">
                  B.E. CSE (2024–2028) · CGPA 8.23
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2.5 last:pb-1">
                <dt className="font-mono-tabular text-[var(--ink-muted)]">Coding Milestones</dt>
                <dd className="text-right font-mono-tabular font-semibold text-[var(--accent)]">
                  <a href="#achievements" className="hover:underline underline-offset-4">
                    338+ LC · 1300+ SR
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
