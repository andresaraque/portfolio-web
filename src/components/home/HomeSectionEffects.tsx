"use client";

import { useEffect } from "react";
import { usePathname } from "@/i18n/navigation";
import {
  isSectionSlug,
  sectionIdFromPathname,
  type SectionSlug,
} from "@/content/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import {
  localeFromLocation,
  pathWithoutLocale,
  withLocalePrefix,
} from "@/lib/localePath";

export function scrollToSection(
  sectionId: SectionSlug | undefined,
  behavior: ScrollBehavior = "auto",
) {
  if (sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({ behavior });
    return;
  }
  window.scrollTo({ top: 0, behavior });
}

export function HomeSectionEffects() {
  const pathname = usePathname();
  const { lockToSection } = useActiveSection();

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const frame = requestAnimationFrame(() => {
      if (isSectionSlug(hash)) {
        const nextPath = withLocalePrefix(`/${hash}`, localeFromLocation());
        window.history.replaceState(window.history.state, "", nextPath);
        lockToSection(hash);
        scrollToSection(hash);
        return;
      }

      const sectionId = sectionIdFromPathname(pathname);
      lockToSection(sectionId);
      scrollToSection(sectionId);
    });

    return () => cancelAnimationFrame(frame);
    // Initial deep-link / hash landing only.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount once
  }, []);

  useEffect(() => {
    lockToSection(sectionIdFromPathname(pathname));
  }, [lockToSection, pathname]);

  useEffect(() => {
    const onPopState = () => {
      const sectionId = sectionIdFromPathname(
        pathWithoutLocale(window.location.pathname),
      );
      lockToSection(sectionId);
      scrollToSection(sectionId);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [lockToSection]);

  return null;
}
