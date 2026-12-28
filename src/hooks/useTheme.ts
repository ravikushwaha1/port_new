"use client";

import { useCallback, useEffect, useState } from "react";

export type ResolvedTheme = "light" | "dark";
const STORAGE_KEY = "color-scheme";

function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getStoredOverride(): ResolvedTheme | null {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === "light" || val === "dark" ? val : null;
  } catch {
    return null;
  }
}

function applyScheme(override: ResolvedTheme | null, resolved: ResolvedTheme) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.content = override ?? "light dark";
  }
  document.documentElement.dataset.theme = resolved;
}

export function useTheme() {
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const sync = () => {
      const override = getStoredOverride();
      const resolved = override ?? getSystemTheme();
      setResolvedTheme(resolved);
      applyScheme(override, resolved);
    };

    sync();
    setMounted(true);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onMediaChange = () => sync();
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) sync();
    };

    media.addEventListener("change", onMediaChange);
    window.addEventListener("storage", onStorage);
    return () => {
      media.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      const systemTheme = getSystemTheme();
      const current = getStoredOverride() ?? systemTheme;
      const target: ResolvedTheme = current === "dark" ? "light" : "dark";

      // Follow Modern Web Guidance two-state override rule:
      // Store literally when target differs from system; clear override when returning to system.
      let nextOverride: ResolvedTheme | null = target;
      try {
        if (target === systemTheme) {
          window.localStorage.removeItem(STORAGE_KEY);
          nextOverride = null;
        } else {
          window.localStorage.setItem(STORAGE_KEY, target);
        }
      } catch {
        // Ignore storage errors (private mode / blocked site data)
      }

      const updateDom = () => {
        setResolvedTheme(target);
        applyScheme(nextOverride, target);
      };

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const docWithVt = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (!prefersReducedMotion && typeof docWithVt.startViewTransition === "function" && origin) {
        const root = document.documentElement;
        const maxRadius = Math.hypot(
          Math.max(origin.x, window.innerWidth - origin.x),
          Math.max(origin.y, window.innerHeight - origin.y)
        );
        root.style.setProperty("--vt-x", `${origin.x}px`);
        root.style.setProperty("--vt-y", `${origin.y}px`);
        root.style.setProperty("--vt-r", `${Math.ceil(maxRadius)}px`);
        root.classList.add("theme-vt");

        const transition = docWithVt.startViewTransition(updateDom);
        transition.finished.finally(() => {
          root.classList.remove("theme-vt");
        });
        return;
      }

      updateDom();
    },
    []
  );

  return {
    theme: resolvedTheme,
    mounted,
    toggleTheme,
  };
}
