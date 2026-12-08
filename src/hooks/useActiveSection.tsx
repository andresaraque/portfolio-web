"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "@/i18n/navigation";
import {
  isHomeShellPath,
  pathnameFromSectionId,
  sectionIdFromPathname,
  sectionSlugs,
  type SectionSlug,
} from "@/content/site";
import { localeFromLocation, withLocalePrefix } from "@/lib/localePath";

type ActiveSectionContextValue = {
  activeSectionId: SectionSlug | undefined;
  lockToSection: (sectionId: SectionSlug | undefined) => void;
};

const ActiveSectionContext = createContext<ActiveSectionContextValue | null>(
  null,
);

function getHeaderOffsetPx(): number {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--header-height")
    .trim();
  if (!raw) {
    return 64;
  }

  const value = parseFloat(raw);
  if (Number.isNaN(value)) {
    return 64;
  }

  if (raw.endsWith("rem")) {
    const rootFont =
      parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    return value * rootFont;
  }

  return value;
}

function readActiveFromDom(): SectionSlug | undefined {
  const probe = getHeaderOffsetPx() + 16;
  let current: SectionSlug | undefined;

  for (const slug of sectionSlugs) {
    const section = document.getElementById(slug);
    if (!section) {
      continue;
    }
    if (section.getBoundingClientRect().top <= probe) {
      current = slug;
    }
  }

  return current;
}

function sectionMatchesTarget(
  target: SectionSlug | undefined,
  current: SectionSlug | undefined,
): boolean {
  if (target === undefined) {
    return current === undefined && window.scrollY <= getHeaderOffsetPx() + 16;
  }
  return current === target;
}

function syncAddressBar(sectionId: SectionSlug | undefined) {
  const nextPath = withLocalePrefix(
    pathnameFromSectionId(sectionId),
    localeFromLocation(),
  );
  if (window.location.pathname !== nextPath) {
    window.history.replaceState(window.history.state, "", nextPath);
  }
}

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const enabled = isHomeShellPath(pathname);

  const [activeSectionId, setActiveSectionId] = useState<
    SectionSlug | undefined
  >(() => sectionIdFromPathname(pathname));
  const lockedTargetRef = useRef<SectionSlug | undefined | null>(null);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearUnlockTimer = useCallback(() => {
    if (unlockTimerRef.current !== null) {
      clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
  }, []);

  const lockToSection = useCallback(
    (sectionId: SectionSlug | undefined) => {
      lockedTargetRef.current = sectionId;
      setActiveSectionId(sectionId);
      clearUnlockTimer();

      const tryRelease = () => {
        if (lockedTargetRef.current === null) {
          return;
        }

        const current = readActiveFromDom();
        if (sectionMatchesTarget(lockedTargetRef.current, current)) {
          lockedTargetRef.current = null;
          clearUnlockTimer();
          window.removeEventListener("scrollend", tryRelease);
          return;
        }

        clearUnlockTimer();
        unlockTimerRef.current = setTimeout(tryRelease, 100);
      };

      window.addEventListener("scrollend", tryRelease);
      unlockTimerRef.current = setTimeout(() => {
        lockedTargetRef.current = null;
        window.removeEventListener("scrollend", tryRelease);
      }, 1200);
    },
    [clearUnlockTimer],
  );

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const update = () => {
      if (lockedTargetRef.current !== null) {
        return;
      }

      const current = readActiveFromDom();
      setActiveSectionId(current);
      syncAddressBar(current);
    };

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      clearUnlockTimer();
    };
  }, [clearUnlockTimer, enabled]);

  const value = useMemo(
    () => ({
      activeSectionId: enabled ? activeSectionId : undefined,
      lockToSection,
    }),
    [activeSectionId, enabled, lockToSection],
  );

  return (
    <ActiveSectionContext.Provider value={value}>
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSection(): ActiveSectionContextValue {
  const context = useContext(ActiveSectionContext);
  if (!context) {
    throw new Error("useActiveSection must be used within ActiveSectionProvider");
  }
  return context;
}
