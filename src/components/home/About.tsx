import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const workflowSteps = [
  { key: "featureBug" as const, number: "01" },
  { key: "developEnvironment" as const, number: "02" },
  { key: "testingEnvironment" as const, number: "03" },
  { key: "production" as const, number: "04" },
];

export function About() {
  const t = useTranslations("about");

  return (
    <section
      id="about"
      className="scroll-mt-24 border-t border-border py-[var(--section-space)]"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <SectionHeading
            subtitle={t("subtitle")}
            title={t("title")}
            description={t("description")}
          />

          <div>
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
                {t("workflow.title")}
              </h3>
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                {t("workflow.ciCd")}
              </span>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {workflowSteps.map((step) => (
                <li
                  key={step.key}
                  className="rounded-2xl border border-border bg-bg-elevated p-5 transition hover:border-accent"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-accent">
                    {step.number}
                  </span>
                  <p className="mt-3 text-lg font-medium text-fg">
                    {t(`workflow.${step.key}`)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
