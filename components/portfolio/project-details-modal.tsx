'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink, Github, X } from 'lucide-react';
import {
  type ProjectTechnologyGroup,
  type Project,
} from '@/lib/projects-data';
import { getProjectTechnologyVisual } from '@/lib/project-tech-icons';
import styles from './project-details-modal.module.css';

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
}

const technologyGroups: ProjectTechnologyGroup[] = [
  'Frontend',
  'Backend',
  'Database',
  'Deployment',
];

export function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  const [isMounted, setIsMounted] = useState(false);
  const [isShown, setIsShown] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [previewIndex, setPreviewIndex] = useState(0);
  const closeTimerRef = useRef<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;

    setPreviewIndex(0);
    setIsClosing(false);
    setIsShown(false);
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;

    const enterFrame = window.requestAnimationFrame(() => setIsShown(true));
    closeButtonRef.current?.focus();

    return () => {
      window.cancelAnimationFrame(enterFrame);
      previouslyFocusedRef.current?.focus({ preventScroll: true });
    };
  }, [project?.id]);

  const handleClose = useCallback(() => {
    if (isClosing) return;

    setIsClosing(true);
    setIsShown(false);

    if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      onClose();
    }, 180);
  }, [isClosing, onClose]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = modalRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, handleClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  if (!project || !isMounted) return null;

  const isVisible = isShown && !isClosing;
  const screenshots = project.screenshots;
  const galleryImage = screenshots[previewIndex] ?? screenshots[0];
  const titleId = `project-modal-title-${project.id}`;

  const showPreviousPreview = () => {
    setPreviewIndex((current) => (current - 1 + screenshots.length) % screenshots.length);
  };

  const showNextPreview = () => {
    setPreviewIndex((current) => (current + 1) % screenshots.length);
  };

  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 transition-opacity duration-200 ease-out sm:p-4 ${
        isVisible ? 'bg-black/70 opacity-100 backdrop-blur-[2px]' : 'bg-black/0 opacity-0'
      }`}
      onClick={handleClose}
      role="presentation"
    >
      <div
        ref={modalRef}
        className={`relative max-h-[86vh] w-full max-w-[880px] overflow-y-auto rounded-2xl border border-border/60 bg-card text-foreground shadow-[0_24px_70px_-28px_rgba(0,0,0,0.55)] transition-[transform,opacity] duration-200 ease-out ${
          isVisible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-2 scale-95 opacity-0'
        }`}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          aria-label="Close project details"
          className="absolute right-3 top-3 z-10 rounded-full border border-border/50 bg-card/90 p-1.5 text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <section className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/50 bg-muted p-3 md:aspect-auto md:min-h-[30rem] md:border-b-0 md:border-r">
            <img
              key={project.id}
              src={project.thumbnail}
              alt={`${project.title} main preview`}
              className="h-full w-full object-contain object-center"
            />
          </section>

          <div className="space-y-5 p-5 sm:p-6">
            <header>
              <span className="inline-flex rounded-full border border-border/50 bg-secondary/70 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                {project.category}
              </span>
              <h3 id={titleId} className="mt-2 text-lg font-semibold leading-tight text-foreground sm:text-xl">
                {project.title}
              </h3>
            </header>

            <section>
              <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-foreground">
                Project Overview
              </h4>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {project.description}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {project.purpose || 'Purpose details to be added.'}
              </p>
            </section>

            {screenshots.length > 0 && (
              <section>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-foreground">
                    Project Photos
                  </h4>
                  <span className="text-[10px] tabular-nums text-muted-foreground">
                    {screenshots.length} photo{screenshots.length > 1 ? 's' : ''}
                  </span>
                </div>

                <div className="rounded-lg border border-border/40 bg-secondary/25 p-2">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-md bg-muted">
                    <img
                      key={`${project.id}-gallery-${previewIndex}`}
                      src={galleryImage}
                      alt={`${project.title} photo ${previewIndex + 1}`}
                      className={`h-full w-full object-cover ${styles.previewImage}`}
                    />
                    {screenshots.length > 1 && (
                      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/20 bg-black/65 p-1 text-white backdrop-blur-sm">
                        <button
                          type="button"
                          onClick={showPreviousPreview}
                          aria-label="Previous project photo"
                          className="rounded-full p-1 transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-9 text-center text-[10px] font-medium tabular-nums">
                          {previewIndex + 1} / {screenshots.length}
                        </span>
                        <button
                          type="button"
                          onClick={showNextPreview}
                          aria-label="Next project photo"
                          className="rounded-full p-1 transition-colors hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  {screenshots.length > 1 && (
                    <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
                      {screenshots.map((screenshot, index) => (
                        <button
                          key={screenshot}
                          type="button"
                          onClick={() => setPreviewIndex(index)}
                          aria-label={`Show project photo ${index + 1}`}
                          aria-current={index === previewIndex ? 'true' : undefined}
                          className={`shrink-0 overflow-hidden rounded border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                            index === previewIndex
                              ? 'border-primary'
                              : 'border-border/60 hover:border-primary/50'
                          }`}
                        >
                          <img
                            src={screenshot}
                            alt=""
                            loading="lazy"
                            className="h-10 w-16 object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}

            <section>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-foreground">
                Key Features
              </h4>
              {project.features.length > 0 ? (
                <ul className="grid gap-1.5 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 rounded-lg border border-border/40 bg-secondary/45 px-2 py-1.5 text-xs text-muted-foreground sm:text-sm"
                    >
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted-foreground">Feature details to be added.</p>
              )}
            </section>

            <section>
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-foreground">
                Technologies Used
              </h4>
              {project.technologies.length > 0 ? (
                <div className="space-y-2.5">
                  {technologyGroups.map((group) => {
                    const technologies = project.technologies.filter(
                      (technology) => technology.group === group,
                    );

                    if (technologies.length === 0) return null;

                    return (
                      <div key={group}>
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                          {group}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {technologies.map((technology) => {
                            const visual = getProjectTechnologyVisual(technology.name);

                            return (
                              <span
                                key={technology.name}
                                className="inline-flex items-center gap-1.5 rounded-md border border-border/40 bg-secondary/75 px-2 py-1 text-[10px] font-medium text-muted-foreground"
                              >
                                {visual && (
                                  <svg
                                    viewBox={visual.viewBox}
                                    fill="currentColor"
                                    aria-hidden="true"
                                    className="h-3 w-3"
                                  >
                                    <path d={visual.path} />
                                  </svg>
                                )}
                                <span>{technology.name}</span>
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">Technology details to be added.</p>
              )}
            </section>

            <section>
              <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-foreground">
                My Contributions
              </h4>
              {project.contributions.length > 0 ? (
                <ul className="space-y-1.5">
                  {project.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="flex items-start gap-2 text-xs text-muted-foreground sm:text-sm"
                    >
                      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-muted-foreground">Contribution details to be added.</p>
              )}
            </section>

            {(project.liveDemoUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-2 border-t border-border/40 pt-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 bg-secondary/50 px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/40 hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub Repository</span>
                  </a>
                )}
                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
