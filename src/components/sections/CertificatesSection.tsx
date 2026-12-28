"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  ExternalLink,
  Eye,
  FileImage,
  FileText,
  Flag,
  Trophy,
} from "lucide-react";
import { certificates } from "@/data/certificates";
import { isValidDocumentUrl } from "@/lib/googleDrive";
import { CertificateModal } from "@/components/ui/CertificateModal";
import { PaginationControls } from "@/components/ui/PaginationControls";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/cn";
import type { CertificateCategory, CertificateItem } from "@/types/portfolio";

type FilterCategory = "All" | CertificateCategory;

const FILTER_OPTIONS: { value: FilterCategory; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Certification", label: "Certifications" },
  { value: "Internship", label: "Internships" },
  { value: "Hackathon", label: "Hackathons" },
  { value: "Competition", label: "Competitions" },
];

const CATEGORY_META: Record<
  CertificateCategory,
  {
    icon: typeof Award;
    badgeClass: string;
  }
> = {
  Certification: {
    icon: Award,
    badgeClass: "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/25",
  },
  Internship: {
    icon: Briefcase,
    badgeClass: "bg-[var(--surface-subtle)] text-[var(--ink)] border-[var(--border-strong)]",
  },
  Hackathon: {
    icon: Trophy,
    badgeClass: "bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/25",
  },
  Competition: {
    icon: Flag,
    badgeClass: "bg-[var(--surface-subtle)] text-[var(--ink)] border-[var(--border-strong)]",
  },
};

const GALLERY_PAGE_SIZE = 4;

export function CertificatesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [visibleGalleryCount, setVisibleGalleryCount] = useState<number>(GALLERY_PAGE_SIZE);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const filteredCertificates =
    activeFilter === "All"
      ? certificates
      : certificates.filter((cert) => cert.category === activeFilter);

  const galleryCertificates = filteredCertificates.filter((c) => Boolean(c.imageUrl));
  const visibleGalleryCertificates = galleryCertificates.slice(0, visibleGalleryCount);
  const ledgerCredentials = filteredCertificates.filter((c) => !c.imageUrl);

  const handleFilterChange = (category: FilterCategory) => {
    setActiveFilter(category);
    setVisibleGalleryCount(GALLERY_PAGE_SIZE);
  };

  const handleShowMoreCertificates = () => {
    setVisibleGalleryCount((prev) =>
      Math.min(prev + GALLERY_PAGE_SIZE, galleryCertificates.length)
    );
  };

  const handleShowLessCertificates = () => {
    setVisibleGalleryCount(GALLERY_PAGE_SIZE);
  };

  const countFor = (cat: FilterCategory) =>
    cat === "All"
      ? certificates.length
      : certificates.filter((c) => c.category === cat).length;

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="mt-20 space-y-8 sm:mt-24"
    >
      <SectionHeader
        id="certificates-heading"
        index="Certificates & Recognition"
        title="Certifications, Internships & Competitions"
        subtitle="Verified technical credentials, internship records, and competition awards. Select any certificate document to inspect it full-size."
        action={
          <div
            role="group"
            aria-label="Filter credentials by category"
            className="flex flex-wrap gap-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleFilterChange(option.value)}
                  className={cn(
                    "control-interactive min-h-[40px] cursor-pointer rounded-lg border px-3 py-1.5 font-mono-tabular text-xs font-medium",
                    selected
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]"
                      : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  )}
                >
                  {option.label} ({countFor(option.value)})
                </button>
              );
            })}
          </div>
        }
      />

      <Reveal>
        <div className="space-y-6">
          {/* Compact Visual Certificate Gallery (progressive 4-at-a-time pagination) */}
          {galleryCertificates.length > 0 ? (
            <div>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {visibleGalleryCertificates.map((cert) => {
                const meta = CATEGORY_META[cert.category];
                const CategoryIcon = meta.icon;

                return (
                  <article
                    key={cert.id}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest("a, button")) return;
                      setSelectedCert(cert);
                    }}
                    className="surface-card surface-interactive group flex cursor-pointer flex-col gap-4 p-4 sm:flex-row sm:items-stretch"
                  >
                    {/* Compact, uncropped framed thumbnail */}
                    {cert.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        aria-label={`Preview ${cert.title} certificate`}
                        className="relative aspect-[4/3] w-full shrink-0 cursor-pointer overflow-hidden rounded-[var(--radius-inner)] border border-[var(--border)] bg-white p-1.5 text-left sm:w-44 md:w-48"
                      >
                        <Image
                          src={cert.imageUrl}
                          alt={`${cert.title} certificate from ${cert.issuer}`}
                          fill
                          sizes="(max-width: 640px) 100vw, 192px"
                          className="object-contain p-1 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
                        />
                      </button>
                    ) : null}

                    {/* Structured Credential Details */}
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-[11px]">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-medium",
                              meta.badgeClass
                            )}
                          >
                            <CategoryIcon className="h-3 w-3" aria-hidden="true" />
                            <span>{cert.category}</span>
                          </span>

                          {cert.issueDate ? (
                            <span className="text-[var(--ink-muted)]">{cert.issueDate}</span>
                          ) : null}
                        </div>

                        <h3 className="font-display text-base font-bold leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                          {cert.title}
                        </h3>

                        <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                          {cert.issuer}
                        </p>

                        {cert.detail ? (
                          <p className="font-mono-tabular text-xs font-medium text-[var(--accent)]">
                            {cert.detail}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="control-interactive inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate</span>
                        </button>

                        {cert.verifyUrl ? (
                          <a
                            href={cert.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View verification for ${cert.title}`}
                            className="group/link inline-flex min-h-[38px] items-center gap-1 font-mono-tabular text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4"
                          >
                            <span>View Verification</span>
                            <ExternalLink
                              className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
              </div>

              <PaginationControls
                visibleCount={visibleGalleryCertificates.length}
                totalCount={galleryCertificates.length}
                initialCount={GALLERY_PAGE_SIZE}
                itemLabel="certificates"
                moreLabel="View More Certificates"
                onShowMore={handleShowMoreCertificates}
                onShowLess={handleShowLessCertificates}
              />
            </div>
          ) : null}

          {/* Interactive Verified Credential Records (Google Drive PDF & Image documents) */}
          {ledgerCredentials.length > 0 ? (
            <div className="surface-card p-5 sm:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3.5">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--ink)]">
                    Credential Records
                  </h3>
                </div>
                <p className="font-mono-tabular text-xs text-[var(--ink-muted)]">
                  Click any record to view its verified Google Drive certificate
                </p>
              </div>

              <ul className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {ledgerCredentials.map((cred) => {
                  const meta = CATEGORY_META[cred.category];
                  const CategoryIcon = meta.icon;
                  const hasValidDoc = isValidDocumentUrl(cred.documentUrl);
                  const isPdfDoc = hasValidDoc && cred.documentType === "pdf";
                  const isImageDoc = hasValidDoc && cred.documentType === "image";

                  return (
                    <li key={cred.id} className="flex">
                      <div
                        onClick={(e) => {
                          if ((e.target as HTMLElement).closest("a, button")) return;
                          if (isImageDoc) {
                            setSelectedCert(cred);
                          } else if (isPdfDoc && cred.documentUrl) {
                            window.open(cred.documentUrl, "_blank", "noopener,noreferrer");
                          }
                        }}
                        className={cn(
                          "group flex w-full flex-col justify-between gap-4 rounded-[var(--radius-inner)] border border-[var(--border)] bg-[var(--surface-subtle)]/55 p-4",
                          hasValidDoc
                            ? "surface-interactive cursor-pointer hover:bg-[var(--surface)]"
                            : "opacity-90"
                        )}
                      >
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tabular text-[11px]">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-medium",
                                  meta.badgeClass
                                )}
                              >
                                <CategoryIcon className="h-3 w-3" aria-hidden="true" />
                                <span>{cred.category}</span>
                              </span>

                              {hasValidDoc ? (
                                <span className="inline-flex items-center gap-1 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--ink-muted)]">
                                  {isPdfDoc ? (
                                    <FileText className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                                  ) : (
                                    <FileImage className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />
                                  )}
                                  <span>{isPdfDoc ? "PDF" : "Image"}</span>
                                </span>
                              ) : null}
                            </div>

                            {cred.issueDate ? (
                              <span className="text-[var(--ink-muted)]">{cred.issueDate}</span>
                            ) : null}
                          </div>

                          <h4
                            className={cn(
                              "font-display text-sm font-bold leading-snug text-[var(--ink)] sm:text-base transition-colors",
                              hasValidDoc && "group-hover:text-[var(--accent)]"
                            )}
                          >
                            {cred.title}
                          </h4>

                          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                            {cred.issuer}
                          </p>

                          {cred.detail || cred.credentialId ? (
                            <p className="font-mono-tabular text-xs text-[var(--accent)]">
                              {[cred.detail, cred.credentialId ? `ID: ${cred.credentialId}` : null]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                          {isPdfDoc && cred.documentUrl ? (
                            <a
                              href={cred.documentUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${cred.title} PDF certificate (opens in new tab)`}
                              className="control-interactive inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>View Certificate</span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : isImageDoc ? (
                            <button
                              type="button"
                              onClick={() => setSelectedCert(cred)}
                              aria-label={`View ${cred.title} certificate preview`}
                              className="control-interactive inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)] group-hover:border-[var(--accent)] group-hover:bg-[var(--accent-soft)] group-hover:text-[var(--accent)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>View Certificate</span>
                            </button>
                          ) : (
                            <span className="inline-flex min-h-[38px] items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono-tabular text-xs text-[var(--ink-muted)]">
                              Document unavailable
                            </span>
                          )}

                          {cred.verifyUrl ? (
                            <a
                              href={cred.verifyUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Verify ${cred.title}`}
                              className="group/link inline-flex min-h-[38px] items-center gap-1 font-mono-tabular text-xs font-medium text-[var(--accent)] hover:underline underline-offset-4"
                            >
                              <span>View Verification</span>
                              <ExternalLink
                                className="h-3.5 w-3.5 motion-safe:transition-transform motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </Reveal>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}
