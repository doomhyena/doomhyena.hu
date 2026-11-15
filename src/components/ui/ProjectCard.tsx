import type { LucideIcon } from "lucide-react";
import { ExternalLink, FolderGit2, Layers3, Shield, Star, Wrench } from "lucide-react";

const statIcons: Record<string, LucideIcon> = {
  Type: Layers3,
  Role: Wrench,
  Focus: Shield,
  Platform: Star,
  Data: Star,
  State: Star,
  Deploy: Star,
  Context: Star,
  Típus: Layers3,
  Szerepkör: Wrench,
  Fókusz: Shield,
  Adatok: Star,
  Állapot: Star,
  Kontextus: Star,
};

interface ProjectStat {
  label: string;
  value: string;
}

interface ProjectItem {
  title: string;
  href?: string;
  description: string;
  responsibilities: readonly string[];
  technologies: readonly string[];
  stats: readonly ProjectStat[];
}

interface ProjectCardLabels {
  projectLabel: string;
  highlights: string;
  stack: string;
  details: string;
}

interface ProjectCardProps {
  project: ProjectItem;
  labels: ProjectCardLabels;
}

export function ProjectCard({ project, labels }: ProjectCardProps) {
  return (
    <article className="panel flex flex-col justify-between p-5 sm:p-6 transition-all duration-300 hover:border-[var(--accent)]/40 hover:shadow-xl shadow-md">
      <div>
        {/* Header: Icon, badge & title */}
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[var(--surface1)] text-[var(--accent)] shadow-sm">
            <FolderGit2 className="h-5 w-5" />
          </span>
          <span className="rounded-full border border-white/10 bg-[var(--surface1)] px-3 py-0.5 text-xs font-medium uppercase tracking-[0.18em] text-[var(--subtext)]">
            {labels.projectLabel}
          </span>
        </div>

        <div className="mt-3.5">
          <h3 className="break-words text-lg sm:text-xl font-bold tracking-tight text-white group">
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white transition-colors hover:text-[var(--accent)]"
              >
                <span>{project.title}</span>
                <ExternalLink className="h-4 w-4 shrink-0 text-[var(--subtext)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]" />
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--subtext)]">
            {project.description}
          </p>
        </div>

        {/* Highlights */}
        <div className="mt-4 border-t border-white/5 pt-3.5">
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {labels.highlights}
          </h4>
          <ul className="mt-2.5 space-y-1.5">
            {project.responsibilities.map((responsibility) => (
              <li
                key={responsibility}
                className="flex items-start gap-2 rounded-lg border border-white/5 bg-[var(--surface1)]/60 px-3 py-1.5 text-xs leading-relaxed text-[var(--text)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom section: Stack & Stats */}
      <div className="mt-4 space-y-3.5 border-t border-white/5 pt-3.5">
        <div>
          <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {labels.stack}
          </h4>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="inline-flex items-center rounded-md border border-white/10 bg-[var(--surface1)] px-2.5 py-0.5 text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)]/30 hover:text-white"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        {project.stats && project.stats.length > 0 && (
          <div>
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {labels.details}
            </h4>
            <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {project.stats.map((stat) => {
                const Icon = statIcons[stat.label] ?? Star;

                return (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-white/5 bg-[var(--surface1)]/80 p-2 sm:p-2.5 text-left"
                  >
                    <div className="flex items-center gap-1.5 text-[var(--subtext)]">
                      <Icon className="h-3 w-3 text-[var(--accent)] shrink-0" />
                      <span className="truncate text-[10px] uppercase tracking-wider">{stat.label}</span>
                    </div>
                    <p className="mt-1 truncate text-xs font-medium text-white" title={stat.value}>
                      {stat.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
