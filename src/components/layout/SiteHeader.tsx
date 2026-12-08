"use client";

import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { isHomeShellPath } from "@/content/site";
import { scrollToSection } from "@/components/home/HomeSectionEffects";
import { useActiveSection } from "@/hooks/useActiveSection";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "@/components/ui/Logo";
import { MobileNav } from "@/components/layout/MobileNav";
import { PrimaryNavLinks } from "@/components/layout/PrimaryNavLinks";
import { Container } from "@/components/ui/Container";

export function SiteHeader() {
  const pathname = usePathname();
  const { lockToSection } = useActiveSection();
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
          className="inline-flex items-center"
          scroll={false}
          onClick={() => {
            if (isHomeShellPath(pathname)) {
              lockToSection(undefined);
              scrollToSection(undefined, "smooth");
            }
          }}
        >
          <Logo />
        </Link>

        <nav className="hidden md:block" aria-label="Primary">
          <PrimaryNavLinks variant="desktop" />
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
