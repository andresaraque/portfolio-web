import { useTranslations } from "next-intl";
import { WorkflowGrid } from "@/components/home/WorkflowGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const t = useTranslations("about");

  return (
    <section
      id="about"
      className="scroll-mt-[var(--header-height)] border-t border-border py-[var(--section-space)]"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <SectionHeading
            subtitle={t("subtitle")}
            title={t("title")}
            description={t("description")}
          />

          <div>
            <h3 className="mb-8 text-center text-sm font-semibold uppercase tracking-[0.18em] text-muted">
              {t("workflow.title")}
            </h3>
            <WorkflowGrid />
          </div>
        </div>
      </Container>
    </section>
  );
}
