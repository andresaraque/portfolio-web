import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  projects,
  projectSlugs,
  type ProjectCategory,
} from "../../src/content/projects";

function loadMessages(locale: "en" | "es") {
  const filePath = path.join(process.cwd(), "messages", `${locale}.json`);
  return JSON.parse(readFileSync(filePath, "utf8")) as {
    project: Record<string, Record<string, unknown>>;
    portfolio: {
      projects: Record<string, { title: string; description: string }>;
    };
  };
}

describe("project content", () => {
  it("exposes four project slugs with valid categories", () => {
    expect(projectSlugs).toHaveLength(4);
    expect(new Set(projectSlugs).size).toBe(4);

    const allowed: ProjectCategory[] = ["frontend", "backend"];
    for (const project of projects) {
      expect(project.categories.length).toBeGreaterThan(0);
      for (const category of project.categories) {
        expect(allowed).toContain(category);
      }
    }
  });

  it("has portfolio and project copy for every slug in both locales", () => {
    for (const locale of ["en", "es"] as const) {
      const messages = loadMessages(locale);

      for (const project of projects) {
        expect(messages.portfolio.projects[project.slug]?.title).toBeTruthy();
        expect(
          messages.portfolio.projects[project.slug]?.description,
        ).toBeTruthy();

        const detail = messages.project[project.slug];
        expect(detail).toBeTruthy();
        expect(detail.companyTitle).toBeTruthy();
        expect(detail.title).toBeTruthy();

        for (const key of project.descriptionKeys) {
          expect(detail[key]).toBeTruthy();
        }

        if (project.caseStudy) {
          const features = detail.features as { title: string; body: string }[];
          expect(features).toHaveLength(project.featureCount);
          for (const feature of features) {
            expect(feature.title).toBeTruthy();
            expect(feature.body).toBeTruthy();
          }
        }

        if (project.gallery) {
          const slides = detail.gallery as { alt: string; caption: string }[];
          expect(slides).toHaveLength(project.gallery.length);
          for (const [index, slide] of slides.entries()) {
            expect(project.gallery[index]?.altKey).toBe(String(index));
            expect(slide.alt).toBeTruthy();
            expect(slide.caption).toBeTruthy();
          }
        }
      }
    }
  });
});
