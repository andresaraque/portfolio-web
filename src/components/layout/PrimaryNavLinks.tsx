"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { isHomeShellPath, navItems } from "@/content/site";
import { scrollToSection } from "@/components/home/HomeSectionEffects";
import { useActiveSection } from "@/hooks/useActiveSection";

type PrimaryNavLinksProps = {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
};

export function PrimaryNavLinks({ variant, onNavigate }: PrimaryNavLinksProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const onHomeShell = isHomeShellPath(pathname);
  const { activeSectionId, lockToSection } = useActiveSection();

  const listClassName =
    variant === "desktop" ? "flex items-center gap-1" : "space-y-2";

  const linkClassName = (isActive: boolean) => {
    if (variant === "desktop") {
      return `inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium transition ${
        isActive
          ? "bg-accent-soft text-accent"
          : "text-muted hover:text-fg"
      }`;
    }

    return `flex min-h-11 items-center rounded-xl px-3 text-lg font-medium transition ${
      isActive
        ? "bg-accent-soft text-accent"
        : "text-fg hover:bg-accent-soft"
    }`;
  };

  return (
    <ul className={listClassName}>
      {navItems.map((item) => {
        const isActive =
          onHomeShell &&
          (item.sectionId === undefined
            ? activeSectionId === undefined
            : activeSectionId === item.sectionId);

        return (
          <li key={item.labelKey}>
            <Link
              href={item.pathname}
              scroll={false}
              className={linkClassName(isActive)}
              aria-current={isActive ? "true" : undefined}
              onClick={() => {
                lockToSection(item.sectionId);
                onNavigate?.();
                scrollToSection(item.sectionId, "smooth");
              }}
            >
              {t(item.labelKey)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
