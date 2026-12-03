import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/content/projects";
import { Button } from "@/components/ui/Button";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const t = useTranslations("portfolio");

  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated transition hover:-translate-y-1 hover:border-accent"
      style={{ viewTransitionName: `project-${project.slug}` }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] overflow-hidden border-b border-border"
      >
        <Image
          src={project.image}
          alt={t(`projects.${project.slug}.title`)}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-fg">
          {t(`projects.${project.slug}.title`)}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {t(`projects.${project.slug}.description`)}
        </p>
        <div className="mt-5">
          <Button href={`/projects/${project.slug}`} variant="secondary" size="sm">
            {t("readMore")}
          </Button>
        </div>
      </div>
    </article>
  );
}
