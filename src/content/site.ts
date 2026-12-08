export const siteConfig = {
  name: "Andres Araque",
  logo: "A_A",
  whatsappPhone: "573217207734",
  email: "andresaraque24dos@gmail.com",
  githubUrl: "https://github.com/andresaraque",
  whatsappUrl: "https://api.whatsapp.com/send?phone=573217207734",
  emailUrl:
    "mailto:andresaraque24dos@gmail.com?subject=Contact%20From%20Portfolio&body=Hello%20Andres,",
  portrait: "/me.png",
} as const;

export const sectionSlugs = [
  "about",
  "skills",
  "education",
  "portfolio",
] as const;

export type SectionSlug = (typeof sectionSlugs)[number];

export type NavPathname = "/" | `/${SectionSlug}`;

export const navItems = [
  { pathname: "/" as const, sectionId: undefined, labelKey: "home" as const },
  {
    pathname: "/about" as const,
    sectionId: "about" as const,
    labelKey: "about" as const,
  },
  {
    pathname: "/skills" as const,
    sectionId: "skills" as const,
    labelKey: "skills" as const,
  },
  {
    pathname: "/education" as const,
    sectionId: "education" as const,
    labelKey: "education" as const,
  },
  {
    pathname: "/portfolio" as const,
    sectionId: "portfolio" as const,
    labelKey: "portfolio" as const,
  },
] as const;

export function isSectionSlug(value: string): value is SectionSlug {
  return (sectionSlugs as readonly string[]).includes(value);
}

export function isHomeShellPath(pathname: string): boolean {
  return (
    pathname === "/" ||
    (pathname.startsWith("/") && isSectionSlug(pathname.slice(1)))
  );
}

export function sectionIdFromPathname(
  pathname: string,
): SectionSlug | undefined {
  if (pathname === "/") {
    return undefined;
  }
  const slug = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  return isSectionSlug(slug) ? slug : undefined;
}

export function pathnameFromSectionId(
  sectionId: SectionSlug | undefined,
): NavPathname {
  return sectionId ? `/${sectionId}` : "/";
}
