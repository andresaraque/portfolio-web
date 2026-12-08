"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const themes = ["light", "dark", "system"] as const;

function subscribe() {
  return () => {};
}

function useHasMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export function ThemeToggle() {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();
  const mounted = useHasMounted();

  if (!mounted) {
    return (
      <div
        className="inline-flex h-11 items-center rounded-full border border-border bg-bg-elevated p-1"
        aria-hidden
      >
        <span className="h-9 w-9" />
      </div>
    );
  }

  return (
    <div
      className="inline-flex h-11 items-center rounded-full border border-border bg-bg-elevated p-1"
      role="group"
      aria-label={t("label")}
    >
      {themes.map((value) => {
        const selected = theme === value;
        const Icon = value === "light" ? Sun : value === "dark" ? Moon : Monitor;

        return (
          <button
            key={value}
            type="button"
            aria-label={t(value)}
            aria-pressed={selected}
            onClick={() => setTheme(value)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition ${
              selected
                ? "bg-accent text-bg"
                : "text-muted hover:text-fg"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden />
          </button>
        );
      })}
    </div>
  );
}
