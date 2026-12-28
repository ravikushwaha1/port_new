/**
 * Shared Google Drive file URL utilities for resume and certificate documents.
 * Explicitly rejects folder URLs (`/drive/folders/`) so a folder is never treated as a single file.
 */

export function extractGoogleDriveFileId(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed || trimmed.includes("/drive/folders/")) {
    return null;
  }

  const fileMatch = trimmed.match(/\/file\/d\/([A-Za-z0-9_-]+)/);
  if (fileMatch?.[1]) {
    return fileMatch[1];
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname.includes("drive.google.com")) {
      const idParam = parsed.searchParams.get("id");
      if (idParam && /^[A-Za-z0-9_-]+$/.test(idParam)) {
        return idParam;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function isValidDocumentUrl(url?: string): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.includes("/drive/folders/")) {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getGoogleDriveDownloadUrl(fileUrl: string): string | null {
  const fileId = extractGoogleDriveFileId(fileUrl);
  if (!fileId) return null;
  return `https://drive.google.com/uc?export=download&id=${fileId}`;
}

export function getGoogleDriveImageUrl(fileUrl: string, maxWidth = 1600): string | null {
  const fileId = extractGoogleDriveFileId(fileUrl);
  if (!fileId) return null;
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w${maxWidth}`;
}
