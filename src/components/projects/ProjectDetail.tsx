import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Project, ProjectLink } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

type ProjectDetailProps = {
  project: Project;
};

type ProofPoint = { value: string; label: string };
type Highlight = { title: string; body: string };

function ProjectLinks({
  project,
  t,
}: {
  project: Project;
  t: ReturnType<typeof useTranslations<"project">>;
}) {
  if (project.links.length === 0) return null;

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {project.links.map((link) => (
        <ProjectLinkButton key={link.href} project={project} link={link} t={t} />
      ))}
    </div>
  );
}

function ProjectLinkButton({
  project,
  link,
  t,
}: {
  project: Project;
  link: ProjectLink;
  t: ReturnType<typeof useTranslations<"project">>;
}) {
  const labelKey =
    link.labelKey === "visit" ? "common.visit" : `${project.slug}.${link.labelKey}`;

  return (
    <Button
      href={link.href}
      external
      variant={link.type === "telegram" ? "primary" : "secondary"}
    >
      {t(labelKey)}
    </Button>
  );
}

function StackLists({
  project,
  t,
}: {
  project: Project;
  t: ReturnType<typeof useTranslations<"project">>;
}) {
  return (
    <>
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
    </>
  );
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  if (project.caseStudy) {
    return <ProjectCaseStudy project={project} />;
  }

  return <StandardProjectDetail project={project} />;
}

function ProjectCaseStudy({ project }: ProjectDetailProps) {
  const t = useTranslations("project");
  const proof = t.raw(`${project.slug}.proof`) as ProofPoint[];
  const highlights = t.raw(`${project.slug}.features`) as Highlight[];

  return (
    <article className="pb-[var(--section-space)] pt-10">
      <Container>
        <Button href="/portfolio" variant="ghost" size="sm" className="mb-8">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          {t("common.backToPortfolio")}
        </Button>

        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
          {t(`${project.slug}.companyTitle`)}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
          {t(`${project.slug}.hook`)}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted">
          {t(`${project.slug}.summary`)}
        </p>
        <ProjectLinks project={project} t={t} />

        {project.gallery ? <ProjectGallery project={project} /> : null}

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {proof.map((item) => (
            <li
              key={item.label}
              className="rounded-2xl border border-border bg-bg-elevated px-4 py-4"
            >
              <p className="font-display text-2xl font-semibold text-fg">
                {item.value}
              </p>
              <p className="mt-1 text-sm leading-snug text-muted">{item.label}</p>
            </li>
          ))}
        </ul>

        <section className="mt-14 max-w-3xl">
          <h2 className="font-display text-3xl font-semibold text-fg">
            {t(`${project.slug}.challengeTitle`)}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {t(`${project.slug}.challenge`)}
          </p>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-3xl font-semibold text-fg">
            {t(`${project.slug}.builtTitle`)}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {t(`${project.slug}.built`)}
          </p>
        </section>

        <section className="mt-12">
          <h2 className="font-display text-3xl font-semibold text-fg">
            {t(`${project.slug}.highlightsTitle`)}
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {highlights.map((highlight) => (
              <li
                key={highlight.title}
                className="rounded-2xl border border-border bg-bg-elevated px-5 py-5"
              >
                <h3 className="text-base font-semibold text-fg">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {highlight.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {project.architectureImage ? (
          <section className="mt-14">
            <h2 className="font-display text-3xl font-semibold text-fg">
              {t(`${project.slug}.architectureTitle`)}
            </h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-bg-elevated p-3 sm:p-6">
              <Image
                src={project.architectureImage}
                alt={t(`${project.slug}.architectureTitle`)}
                width={2584}
                height={1570}
                sizes="100vw"
                className="h-auto w-full"
              />
            </div>
          </section>
        ) : null}

        <StackLists project={project} t={t} />

        <section className="mt-14 rounded-2xl border border-border bg-accent-soft px-6 py-8 sm:px-8">
          <h2 className="font-display text-3xl font-semibold text-fg">
            {t(`${project.slug}.ctaTitle`)}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
            {t(`${project.slug}.ctaBody`)}
          </p>
          <ProjectLinks project={project} t={t} />
        </section>
      </Container>
    </article>
  );
}

function StandardProjectDetail({ project }: ProjectDetailProps) {
  const t = useTranslations("project");
  const features =
    project.featureCount > 0
      ? (t.raw(`${project.slug}.features`) as string[])
      : [];

  return (
    <article className="pb-[var(--section-space)] pt-10">
      <Container>
        <Button
          href="/portfolio"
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
