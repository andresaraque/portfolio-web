import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Project } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const t = useTranslations("project");
  const features =
    project.featureCount > 0
      ? (t.raw(`${project.slug}.features`) as string[])
      : [];

  return (
    <article className="pb-[var(--section-space)] pt-10">
      <Container>
        <Button
          href={{ pathname: "/", hash: "portfolio" }}
          variant="ghost"
          size="sm"
          className="mb-8"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {t("common.backToPortfolio")}
        </Button>

        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          {t(`${project.slug}.companyTitle`)}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
          {t(`${project.slug}.title`)}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-border bg-bg-elevated">
            <Image
              src={project.image}
              alt={t(`${project.slug}.title`)}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            {project.descriptionKeys.map((key) => (
              <p
                key={key}
                className="mb-4 text-base leading-relaxed text-muted"
              >
                {t(`${project.slug}.${key}`)}
              </p>
            ))}

            {project.slug === "otp" ? (
              <p className="mb-4 rounded-xl border border-border bg-accent-soft px-4 py-3 text-sm text-accent">
                {t("otp.tooltip")}
              </p>
            ) : null}

            {project.links.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.map((link) => {
                  const labelKey =
                    link.labelKey === "visit"
                      ? "common.visit"
                      : `${project.slug}.${link.labelKey}`;

                  return (
                    <Button
                      key={link.href}
                      href={link.href}
                      external
                      variant={link.type === "telegram" ? "primary" : "secondary"}
                    >
                      {t(labelKey)}
                    </Button>
                  );
                })}
              </div>
            ) : null}

            {features.length > 0 ? (
              <ul className="mt-8 space-y-3">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-xl border border-border bg-bg-elevated px-4 py-3 text-sm leading-relaxed text-muted"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                {t("common.technologies")}
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border px-3 py-1.5 text-sm text-fg"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {project.awsServices.length > 0 ? (
              <div className="mt-6">
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                  {t("common.awsServices")}
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.awsServices.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-accent-soft px-3 py-1.5 text-sm text-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        {project.architectureImage ? (
          <section className="mt-14">
            <h2 className="font-display text-3xl font-semibold text-fg">
              {project.slug === "otp"
                ? t("otp.architecture")
                : t("emma.architectureTitle")}
            </h2>
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-bg-elevated">
              <Image
                src={project.architectureImage}
                alt={
                  project.slug === "otp"
                    ? t("otp.architecture")
                    : t("emma.architectureTitle")
                }
                fill
                sizes="100vw"
                className="object-contain p-4"
              />
            </div>
          </section>
        ) : null}
      </Container>
    </article>
  );
}
