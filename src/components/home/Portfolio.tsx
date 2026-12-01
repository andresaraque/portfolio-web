"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { projects, type ProjectCategory } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

type FilterValue = "all" | ProjectCategory;

const filters: FilterValue[] = ["all", "frontend", "backend"];

export function Portfolio() {
  const t = useTranslations("portfolio");
  const [active, setActive] = useState<FilterValue>("all");

  const visibleProjects = useMemo(() => {
    if (active === "all") {
      return projects;
    }
    return projects.filter((project) => project.categories.includes(active));
  }, [active]);

  return (
    <section
      id="portfolio"
      className="scroll-mt-24 border-t border-border py-[var(--section-space)]"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading subtitle={t("subtitle")} title={t("title")} />
          <div
            className="inline-flex flex-wrap gap-2 rounded-full border border-border bg-bg-elevated p-1"
            role="group"
            aria-label="Project filters"
          >
            {filters.map((filter) => {
              const selected = active === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActive(filter)}
                  className={`min-h-10 rounded-full px-4 text-sm font-medium transition ${
                    selected
                      ? "bg-accent text-bg"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  {t(`filters.${filter}`)}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
