"use client";

import { useMemo, useState } from "react";
import { flushSync } from "react-dom";
import { useTranslations } from "next-intl";
import { projects, type ProjectCategory } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";

type FilterValue = "all" | ProjectCategory;

const filters: FilterValue[] = ["all", "frontend", "backend"];

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type ViewTransitionCapableDocument = Document & {
  startViewTransition: (updateCallback: () => void) => unknown;
};

function getViewTransitionDocument(): ViewTransitionCapableDocument | null {
  if (typeof document === "undefined") {
    return null;
  }

  const candidate = document as ViewTransitionCapableDocument;
  if (typeof candidate.startViewTransition !== "function") {
    return null;
  }

  return candidate;
}

export function Portfolio() {
  const t = useTranslations("portfolio");
  const [active, setActive] = useState<FilterValue>("all");

  const visibleProjects = useMemo(() => {
    if (active === "all") {
      return projects;
    }
    return projects.filter((project) => project.categories.includes(active));
  }, [active]);

  function selectFilter(filter: FilterValue) {
    if (filter === active) {
      return;
    }

    const viewTransitionDocument = getViewTransitionDocument();
    if (!viewTransitionDocument || prefersReducedMotion()) {
      setActive(filter);
      return;
    }

    viewTransitionDocument.startViewTransition(() => {
      flushSync(() => {
        setActive(filter);
      });
    });
  }

  return (
    <section
      id="portfolio"
      className="scroll-mt-[var(--header-height)] border-t border-border py-[var(--section-space)]"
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
                  onClick={() => selectFilter(filter)}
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
