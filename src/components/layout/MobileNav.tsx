"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems } from "@/content/site";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "@/components/ui/Logo";

function buildHref(hash?: string) {
  return hash ? { pathname: "/" as const, hash } : ("/" as const);
}

export function MobileNav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [navPathname, setNavPathname] = useState(pathname);
  const panelId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  if (pathname !== navPathname) {
    setNavPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className={`inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg-elevated text-fg ${
          open ? "invisible" : ""
        }`}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={t("openMenu")}
        aria-hidden={open}
        tabIndex={open ? -1 : 0}
        onClick={() => setOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-bg/80 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div
            id={panelId}
            className="absolute inset-x-0 top-0 border-b border-border bg-bg-elevated px-4 pb-6 pt-[max(1rem,env(safe-area-inset-top))] shadow-xl"
            role="dialog"
            aria-modal="true"
          >
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button
                ref={closeButtonRef}
                type="button"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border"
                aria-label={t("closeMenu")}
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile">
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.labelKey}>
                    <Link
                      href={buildHref(item.hash)}
                      className="flex min-h-11 items-center rounded-xl px-3 text-lg font-medium text-fg hover:bg-accent-soft"
                      onClick={() => setOpen(false)}
                    >
                      {t(item.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
