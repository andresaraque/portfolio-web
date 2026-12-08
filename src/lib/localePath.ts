import { routing, type AppLocale } from "@/i18n/routing";

function isAppLocale(value: string): value is AppLocale {
  return (routing.locales as readonly string[]).includes(value);
}

/** Locale prefix currently in the browser URL (`/es/about` → `es`). */
export function localeFromLocation(
  pathname = typeof window === "undefined" ? "/" : window.location.pathname,
): AppLocale {
  const segment = pathname.split("/").filter(Boolean)[0];
  return segment && isAppLocale(segment) ? segment : routing.defaultLocale;
}

/** Strip the locale prefix from a browser pathname (`/en/about` → `/about`). */
export function pathWithoutLocale(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) {
    return "/";
  }

  if (isAppLocale(segments[0])) {
    const rest = segments.slice(1);
    return rest.length === 0 ? "/" : `/${rest.join("/")}`;
  }

  return pathname.startsWith("/") ? pathname : `/${pathname}`;
}

/** Build a locale-prefixed path for history APIs (`/about` + `en` → `/en/about`). */
export function withLocalePrefix(
  pathname: string,
  locale: string,
): string {
  const normalized = pathname === "/" ? "" : pathname;
  return `/${locale}${normalized}`;
}
