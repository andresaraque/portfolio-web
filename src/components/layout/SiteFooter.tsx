import { Mail, MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="currentColor"
      aria-hidden
    >
      <path d="M12 2C6.477 2 2 6.586 2 12.253c0 4.537 2.865 8.387 6.839 9.747.5.094.683-.222.683-.482 0-.237-.009-.866-.013-1.7-2.782.62-3.37-1.38-3.37-1.38-.454-1.18-1.11-1.494-1.11-1.494-.908-.638.069-.625.069-.625 1.004.072 1.533 1.06 1.533 1.06.892 1.57 2.341 1.116 2.91.854.092-.665.35-1.116.636-1.373-2.22-.259-4.555-1.142-4.555-5.084 0-1.123.39-2.042 1.029-2.762-.103-.26-.446-1.302.098-2.714 0 0 .84-.276 2.75 1.055A9.3 9.3 0 0 1 12 7.11a9.3 9.3 0 0 1 2.504.345c1.909-1.331 2.748-1.055 2.748-1.055.546 1.412.203 2.454.1 2.714.64.72 1.028 1.639 1.028 2.762 0 3.952-2.339 4.822-4.566 5.076.36.318.68.946.68 1.908 0 1.377-.012 2.487-.012 2.825 0 .263.18.58.688.481A10.27 10.27 0 0 0 22 12.253C22 6.586 17.523 2 12 2Z" />
    </svg>
  );
}

export function SiteFooter() {
  const t = useTranslations("footer");

  const socials: Array<{ href: string; label: string; icon: ReactNode }> = [
    {
      href: siteConfig.whatsappUrl,
      label: "WhatsApp",
      icon: <MessageCircle className="h-5 w-5" aria-hidden />,
    },
    {
      href: siteConfig.githubUrl,
      label: "GitHub",
      icon: <GitHubIcon />,
    },
    {
      href: siteConfig.emailUrl,
      label: "Email",
      icon: <Mail className="h-5 w-5" aria-hidden />,
    },
  ];

  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <Link href="/" className="inline-flex items-center">
            <Logo className="text-[1.75rem]" />
          </Link>
          <p className="mt-2 text-sm text-muted">{t("copyright")}</p>
        </div>

        <ul className="flex items-center gap-3">
          {socials.map(({ href, label, icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition hover:border-accent hover:text-accent"
              >
                {icon}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
