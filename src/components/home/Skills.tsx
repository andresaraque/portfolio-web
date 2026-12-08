import { useTranslations } from "next-intl";
import { skillGroups } from "@/content/skills";
import { SkillIcon } from "@/components/home/SkillIcon";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  const t = useTranslations("skills");

  return (
    <section
      id="skills"
      className="scroll-mt-[var(--header-height)] border-t border-border py-[var(--section-space)]"
    >
      <Container>
        <SectionHeading subtitle={t("subtitle")} title={t("title")} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.id}
              className="rounded-2xl border border-border bg-bg-elevated p-6"
            >
              <h3 className="text-lg font-semibold text-fg">{t(group.id)}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1.5 text-sm text-muted"
                  >
                    <SkillIcon name={item} />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
