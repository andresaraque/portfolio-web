import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  getProjectBySlug,
  projectSlugs,
  type ProjectSlug,
} from "@/content/projects";
import { routing } from "@/i18n/routing";
import { ProjectDetail } from "@/components/projects/ProjectDetail";

type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projectSlugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: "project" });
  const meta = await getTranslations({ locale, namespace: "meta" });
  const title = t(`${project.slug}.title`);

  return {
    title: meta("projectTitle", { title }),
    description: t(
      project.descriptionKeys[0]
        ? `${project.slug}.${project.descriptionKeys[0]}`
        : `${project.slug}.description`,
    ),
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project || !projectSlugs.includes(slug as ProjectSlug)) {
    notFound();
  }

  return <ProjectDetail project={project} />;
}
