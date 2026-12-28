"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { Download, ExternalLink, FileWarning, X } from "lucide-react";
import {
  getGoogleDriveDownloadUrl,
  getGoogleDriveImageUrl,
  isValidDocumentUrl,
} from "@/lib/googleDrive";
import type { CertificateItem } from "@/types/portfolio";

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

function ModalBody({
  certificate,
  titleId,
  onRequestClose,
}: {
  certificate: CertificateItem;
  titleId: string;
  onRequestClose: () => void;
}) {
  const [driveImgError, setDriveImgError] = useState(false);

  const hasValidDriveDoc = isValidDocumentUrl(certificate.documentUrl);
  const driveThumbUrl =
    hasValidDriveDoc && certificate.documentType === "image"
      ? getGoogleDriveImageUrl(certificate.documentUrl!)
      : null;
  const driveDownloadUrl =
    hasValidDriveDoc && certificate.documentUrl
      ? getGoogleDriveDownloadUrl(certificate.documentUrl)
      : null;

  return (
    <div className="flex max-h-[92dvh] flex-col">
      <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 font-mono-tabular text-xs text-[var(--ink-muted)]">
            <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-0.5 font-semibold text-[var(--accent)]">
              {certificate.category}
            </span>
            <span>{certificate.issuer}</span>
            {certificate.issueDate ? <span>· {certificate.issueDate}</span> : null}
          </div>
          <h1
            id={titleId}
            className="font-display text-lg font-bold text-[var(--ink)] sm:text-xl"
          >
            {certificate.title}
          </h1>
        </div>

        <button
          type="button"
          onClick={onRequestClose}
          aria-label="Close certificate preview"
          autoFocus
          className="control-interactive inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--inverse-bg)] hover:text-[var(--inverse-ink)]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Complete, uncropped certificate view across desktop, tablet, and mobile */}
      <div className="flex flex-1 items-center justify-center overflow-auto bg-[var(--surface-subtle)] p-3 sm:p-6">
        {certificate.imageUrl ? (
          <div className="overflow-hidden rounded-[var(--radius-inner)] border border-[var(--border)] bg-white shadow-sm">
            <Image
              src={certificate.imageUrl}
              alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
              width={1400}
              height={1000}
              unoptimized
              className="mx-auto block h-auto max-h-[68dvh] w-auto max-w-full object-contain"
              priority
            />
          </div>
        ) : driveThumbUrl && !driveImgError ? (
          <div className="overflow-hidden rounded-[var(--radius-inner)] border border-[var(--border)] bg-white shadow-sm">
            {/* Standard <img> loads dynamic Google Drive image previews cleanly */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={driveThumbUrl}
              alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
              loading="eager"
              decoding="async"
              onError={() => setDriveImgError(true)}
              className="mx-auto block h-auto max-h-[68dvh] w-auto max-w-full object-contain"
            />
          </div>
        ) : (
          <div className="flex max-w-md flex-col items-center gap-3 rounded-[var(--radius-inner)] border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
            <FileWarning className="h-8 w-8 text-[var(--accent)]" aria-hidden="true" />
            <p className="font-display text-base font-bold text-[var(--ink)]">
              Preview unavailable inline
            </p>
            <p className="text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
              Open the certificate document directly in Google Drive to inspect or download
              the original file.
            </p>
            {hasValidDriveDoc ? (
              <a
                href={certificate.documentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="control-interactive inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 font-mono-tabular text-xs font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
              >
                <span>Open Certificate in Google Drive</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-tabular text-xs text-[var(--ink-muted)]">
          {certificate.detail ? <span>{certificate.detail}</span> : null}
          {certificate.credentialId ? (
            <span>Credential ID: {certificate.credentialId}</span>
          ) : null}
          {!certificate.detail && !certificate.credentialId ? (
            <span>Press Esc to close</span>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {hasValidDriveDoc ? (
            <a
              href={certificate.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="control-interactive inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3.5 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>Open in Drive</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}

          {driveDownloadUrl ? (
            <a
              href={driveDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="control-interactive inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-3.5 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>
          ) : null}

          {certificate.verifyUrl ? (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="control-interactive inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-1.5 font-mono-tabular text-xs font-semibold text-[var(--on-accent)] hover:bg-[var(--accent-hover)]"
            >
              <span>View Verification</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}

          <button
            type="button"
            onClick={onRequestClose}
            className="control-interactive inline-flex min-h-[42px] cursor-pointer items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-4 py-1.5 font-mono-tabular text-xs font-medium text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export function CertificateModal({ certificate, onClose }: CertificateModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (certificate && !dialog.open) {
      dialog.showModal();
    } else if (!certificate && dialog.open) {
      dialog.close();
    }
  }, [certificate]);

  const isOutside = (e: React.PointerEvent<HTMLDialogElement>, dialog: HTMLDialogElement) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        pressedOutsideRef.current = isOutside(e, dialog);
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (pressedOutsideRef.current && isOutside(e, dialog)) {
          dialog.close();
        }
        pressedOutsideRef.current = false;
      }}
      className="native-modal m-auto max-h-[92dvh] w-[min(95vw,1000px)] max-w-none overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface)] p-0 text-[var(--ink)] shadow-[var(--shadow-card-hover)]"
    >
      {certificate ? (
        <ModalBody
          key={certificate.id}
          certificate={certificate}
          titleId={titleId}
          onRequestClose={() => dialogRef.current?.close()}
        />
      ) : null}
    </dialog>
  );
}
