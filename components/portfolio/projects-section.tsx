'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '@/lib/projects-data';
import { ProjectCard } from './project-card';

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + projects.length) % projects.length);
  };

  const showNext = () => {
    setActiveIndex((current) => (current + 1) % projects.length);
  };

  const getOffset = (index: number) => {
    let offset = index - activeIndex;
    if (offset > projects.length / 2) offset -= projects.length;
    if (offset < -projects.length / 2) offset += projects.length;
    return offset;
  };

  return (
    <section id="projects" className="py-20 px-4 bg-secondary/30 overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-12 text-balance">
          Featured Projects
        </h2>

        <div className="relative mx-auto max-w-xl md:h-[520px] md:max-w-5xl">
          {projects.map((project, index) => {
            const offset = getOffset(index);
            const isActive = offset === 0;

            const positionClasses = isActive
              ? 'md:left-1/2 md:-translate-x-1/2 md:translate-y-0 md:rotate-0 md:scale-100 md:z-30'
              : offset < 0
                ? 'md:left-[25%] md:-translate-x-1/2 md:translate-y-7 md:-rotate-6 md:scale-[0.86] md:z-20'
                : 'md:left-[75%] md:-translate-x-1/2 md:translate-y-7 md:rotate-6 md:scale-[0.86] md:z-20';

            return (
              <div
                key={project.id}
                className={`w-full md:absolute md:top-0 md:h-[470px] md:w-[min(58%,520px)] ${positionClasses} ${
                  isActive ? 'block' : 'hidden md:block'
                } md:transition-all md:duration-500 md:ease-out`}
              >
                <ProjectCard
                  {...project}
                  showcase
                  active={isActive}
                  onActivate={() => setActiveIndex(index)}
                />
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous project"
            className="rounded-full border border-border/60 bg-card/70 p-2.5 text-muted-foreground shadow-sm backdrop-blur-sm transition-all hover:border-primary/40 hover:text-primary active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${project.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex
                    ? 'w-7 bg-primary'
                    : 'w-2 bg-muted-foreground/35 hover:bg-muted-foreground/70'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={showNext}
            aria-label="Next project"
            className="rounded-full border border-border/60 bg-card/70 p-2.5 text-muted-foreground shadow-sm backdrop-blur-sm transition-all hover:border-primary/40 hover:text-primary active:scale-95"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
