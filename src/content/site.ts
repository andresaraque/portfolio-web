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

export const navItems = [
  { href: "/", hash: undefined, labelKey: "home" as const },
  { href: "/", hash: "about", labelKey: "about" as const },
  { href: "/", hash: "skills", labelKey: "skills" as const },
  { href: "/", hash: "education", labelKey: "education" as const },
  { href: "/", hash: "portfolio", labelKey: "portfolio" as const },
] as const;
