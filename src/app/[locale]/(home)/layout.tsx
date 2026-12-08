import { setRequestLocale } from "next-intl/server";
import { HomeSections } from "@/components/home/HomeSections";
import { routing } from "@/i18n/routing";

type HomeShellLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const dynamic = "force-static";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function HomeShellLayout({
  children,
  params,
}: HomeShellLayoutProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HomeSections />
      {children}
    </>
  );
}
