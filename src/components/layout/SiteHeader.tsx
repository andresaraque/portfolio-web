"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems, siteConfig } from "@/content/site";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { MobileNav } from "@/components/layout/MobileNav";
import { Container } from "@/components/ui/Container";

function buildHref(hash?: string) {
  return hash ? { pathname: "/" as const, hash } : ("/" as const);
}

export function SiteHeader() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const forceScrolled = pathname.includes("/projects/");
  const [scrolled, setScrolled] = useState(forceScrolled);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12 || forceScrolled);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [forceScrolled]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition ${
        scrolled
          ? "border-border bg-bg/85 backdrop-blur-md"
          : "border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-[var(--header-height)] items-center justify-between gap-4 pt-[env(safe-area-inset-top)]">
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-fg"
        >
          {siteConfig.logo}
        </Link>

        <nav className="hidden md:block" aria-label="Primary">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.labelKey}>
                <Link
                  href={buildHref(item.hash)}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-muted transition hover:text-fg"
                >
                  {t(item.labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        <MobileNav />
      </Container>
    </header>
  );
}
