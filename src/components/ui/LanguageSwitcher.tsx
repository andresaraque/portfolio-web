"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { pathWithoutLocale } from "@/lib/localePath";

const locales: AppLocale[] = ["en", "es"];

export function LanguageSwitcher() {
  const t = useTranslations("language");
  const locale = useLocale();
  const router = useRouter();

  return (
    <div
      className="inline-flex h-11 items-center rounded-full border border-border bg-bg-elevated p-1"
      role="group"
      aria-label={t("selector")}
    >
      {locales.map((value) => {
        const selected = locale === value;
        const label = value === "en" ? t("english") : t("spanish");

        return (
          <button
            key={value}
            type="button"
            aria-pressed={selected}
            onClick={() => {
              const pathname = pathWithoutLocale(window.location.pathname);
              router.replace(pathname, { locale: value });
            }}
            className={`min-h-9 min-w-11 rounded-full px-3 text-xs font-semibold uppercase tracking-wide transition ${
              selected
                ? "bg-accent text-bg"
                : "text-muted hover:text-fg"
            }`}
          >
            {value}
            <span className="sr-only">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
