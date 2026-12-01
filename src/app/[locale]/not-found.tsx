import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function LocaleNotFound() {
  const t = useTranslations("notFound");

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold text-fg">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-md text-muted">{t("description")}</p>
      <div className="mt-8">
        <Button href="/">{t("cta")}</Button>
      </div>
    </Container>
  );
}
