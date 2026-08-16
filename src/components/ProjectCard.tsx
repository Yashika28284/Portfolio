import { ArrowUpRight } from "lucide-react";
import type { Project } from "../types/portfolio";

interface Props {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: Props) {
  const hasLink = project.link && project.link.trim().length > 0;
  const hasImage = project.image && project.image.trim().length > 0;

  return (
    <div
      className="sticky top-24 mb-6 overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-card)]"
      style={{ top: `${96 + index * 16}px` }}
    >
      <div className="grid gap-0 md:grid-cols-2">
        <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#0f0f0f] md:aspect-auto">
          {hasImage ? (
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#151515] to-[#0a0a0a] px-8 text-center">
              <span className="font-mono text-xs tracking-[0.2em] text-[var(--color-muted)]">
                {project.year}
              </span>
              <span className="accent-gradient-text text-2xl font-semibold md:text-3xl">
                {project.title}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-8 md:p-10">
          <div>
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-sm text-[var(--color-muted)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              {project.highlight && (
                <span className="rounded-full border border-[var(--color-border)] px-3 py-1 text-[10px] font-medium tracking-[0.15em] text-[var(--color-muted)]">
                  FEATURED
                </span>
              )}
            </div>

            <h3 className="text-2xl font-semibold text-[#f4f1ea] md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{project.subtitle}</p>
            <p className="mt-5 text-[#c8c8c8]">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs text-[#dadada]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <span className="text-sm text-[var(--color-muted)]">{project.role}</span>
            {hasLink && (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="accent-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-black transition-transform duration-300 hover:-translate-y-0.5"
              >
                VIEW ON GITHUB
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
