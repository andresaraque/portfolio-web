"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "@/i18n/navigation";
import { PrimaryNavLinks } from "@/components/layout/PrimaryNavLinks";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Logo } from "@/components/ui/Logo";

const MD_MEDIA_QUERY = "(min-width: 768px)";

export function MobileNav() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [navPathname, setNavPathname] = useState(pathname);
  const [mounted, setMounted] = useState(false);
  const panelId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  if (pathname !== navPathname) {
    setNavPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const mediaQuery = window.matchMedia(MD_MEDIA_QUERY);
    const onMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpen(false);
      }
    };

    if (mediaQuery.matches) {
      setOpen(false);
      return;
    }

    mediaQuery.addEventListener("change", onMediaChange);
    return () => mediaQuery.removeEventListener("change", onMediaChange);
  }, [open]);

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

  const overlay =
    open && mounted
      ? createPortal(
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
                <PrimaryNavLinks
                  variant="mobile"
                  onNavigate={() => setOpen(false)}
                />
              </nav>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
            </div>
          </div>,
          document.body,
        )
      : null;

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

      {overlay}
    </div>
  );
}
