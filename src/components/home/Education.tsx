import Image from "next/image";
import { useTranslations } from "next-intl";
import { educationItems } from "@/content/education";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CredlyBadge } from "@/components/home/CredlyBadge";

export function Education() {
  const t = useTranslations("education");

  return (
    <section
      id="education"
      className="scroll-mt-[var(--header-height)] border-t border-border py-[var(--section-space)]"
    >
      <Container>
        <SectionHeading subtitle={t("subtitle")} title={t("title")} />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {educationItems.map((item) => {
            const skills = t.raw(`${item.id}.skills`) as string[];

            return (
              <article
                key={item.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated"
              >
                <div className="flex min-h-48 items-center justify-center border-b border-border bg-bg p-6">
                  {item.credlyBadgeId ? (
                    <CredlyBadge badgeId={item.credlyBadgeId} />
                  ) : item.image ? (
                    <Image
                      src={item.image}
                      alt={t(`${item.id}.title`)}
                      width={360}
                      height={260}
                      className="h-auto max-h-44 w-auto object-contain"
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold text-fg">
                    {t(`${item.id}.title`)}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-accent">
                    {t(`${item.id}.institution`)}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {t(`${item.id}.duration`)}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {t(`${item.id}.description`)}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {skills.slice(0, item.skillCount).map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
