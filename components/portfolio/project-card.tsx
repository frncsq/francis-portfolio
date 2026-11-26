'use client';

import { ArrowUpRight, ExternalLink, Github, Images } from 'lucide-react';
import type { Project } from '@/lib/projects-data';

interface ProjectCardProps {
  project: Project;
  active?: boolean;
  className?: string;
  onOpenDetails?: () => void;
}

export function ProjectCard({
  project,
  active = false,
  className = '',
  onOpenDetails,
}: ProjectCardProps) {
  const technologies = project.technologies.slice(0, 4).map((technology) => technology.name);
  const photoCount = project.screenshots.length;

  return (
    <article
      data-active={active}
      tabIndex={0}
      aria-label={`${project.title} details`}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        onOpenDetails?.();
      }}
      onKeyDown={(event) => {
        if (event.target !== event.currentTarget) return;
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onOpenDetails?.();
        }
      }}
      className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border bg-card transition-[transform,box-shadow,border-color] duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
        active
          ? 'border-primary/35 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.42)]'
          : 'border-border/60 shadow-[0_8px_20px_-14px_rgba(0,0,0,0.32)]'
      } ${className}`}
    >
      <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden border-b border-border/50 bg-muted">
        <img
          src={project.thumbnail}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        <span className="absolute left-2.5 top-2.5 rounded-full border border-white/20 bg-black/65 px-1.5 py-0.5 text-[8px] font-medium uppercase tracking-[0.1em] text-white sm:text-[9px]">
          {project.category}
        </span>
        {photoCount > 1 && (
          <span className="absolute bottom-2 right-2.5 z-10 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/65 px-2 py-0.5 text-[9px] font-medium text-white">
            <Images className="h-3 w-3" />
            {photoCount} photos
          </span>
        )}
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onOpenDetails?.();
          }}
          title="View project details"
          aria-label={`View details for ${project.title}`}
          className="absolute right-2.5 top-2.5 z-20 rounded-full border border-white/20 bg-black/65 p-1 text-white transition-colors hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-sm font-semibold leading-tight text-foreground sm:text-base">
            {project.title}
          </h3>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              title="View on GitHub"
              aria-label={`View ${project.title} on GitHub`}
              className="z-20 shrink-0 rounded-lg border border-border/50 p-1.5 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <Github className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <p className="line-clamp-2 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
          {project.description}
        </p>

        {technologies.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-border/40 bg-secondary/75 px-1.5 py-0.5 text-[9px] font-medium text-muted-foreground sm:text-[10px]"
              >
                {technology}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-border/40 pt-1.5">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onOpenDetails?.();
            }}
            className="z-20 inline-flex items-center gap-1.5 text-[10px] font-medium text-primary transition-colors hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:text-[11px]"
          >
            <span>View Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="z-20 inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
