'use client';

import {
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '@/lib/projects-data';
import { ProjectCard } from './project-card';
import { ProjectDetailsModal } from './project-details-modal';
import styles from './projects-section.module.css';

type ProjectLayerStyle = CSSProperties & Record<`--${string}`, string>;

function getStepsFromFront(index: number, activeIndex: number, count: number) {
  const rank = (index - activeIndex + count) % count;
  return rank === 0 ? 0 : count - rank;
}

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [detailsIndex, setDetailsIndex] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const parallaxRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });
  const parallaxFrameRef = useRef<number | null>(null);
  const activeIndexRef = useRef(0);
  const rotationTimeoutRef = useRef<number | null>(null);
  const clickTimeoutRef = useRef<number | null>(null);
  const rotationLockedRef = useRef(false);
  const suppressClickRef = useRef(false);
  const isMobileRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    pointerType: 'mouse',
  });

  const setActive = useCallback((index: number, force = false) => {
    const nextIndex = (index + projects.length) % projects.length;

    if (nextIndex === activeIndexRef.current || (!force && rotationLockedRef.current)) return;

    activeIndexRef.current = nextIndex;
    setActiveIndex(nextIndex);

    if (!reducedMotionRef.current) {
      rotationLockedRef.current = true;

      if (rotationTimeoutRef.current !== null) window.clearTimeout(rotationTimeoutRef.current);
      rotationTimeoutRef.current = window.setTimeout(() => {
        rotationLockedRef.current = false;
      }, 480);
    }
  }, []);

  const showPrevious = useCallback(() => {
    setActive(activeIndexRef.current - 1);
  }, [setActive]);

  const showNext = useCallback(() => {
    setActive(activeIndexRef.current + 1);
  }, [setActive]);

  const openDetails = useCallback(
    (index: number) => {
      setActive(index, true);
      setDetailsIndex(index);
    },
    [setActive],
  );

  const closeDetails = useCallback(() => {
    setDetailsIndex(null);
  }, []);

  const applyPointerFrame = useCallback(() => {
    parallaxFrameRef.current = null;

    const current = pointerCurrentRef.current;
    const target = pointerTargetRef.current;
    const easing = reducedMotionRef.current ? 1 : 0.14;

    current.x += (target.x - current.x) * easing;
    current.y += (target.y - current.y) * easing;

    const settled =
      Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;

    if (settled) {
      current.x = target.x;
      current.y = target.y;
    }

    const isCompact = window.innerWidth < 1024;
    const movementScale = isCompact ? 0.4 : 0.75;
    const deckShift = 0;
    const deck = deckRef.current;
    const section = sectionRef.current;

    deck?.style.setProperty(
      'transform',
      `translate3d(${deckShift}%, 0, 0) rotateX(${(-current.y * 2.4 * movementScale).toFixed(2)}deg) rotateY(${(current.x * 3 * movementScale).toFixed(2)}deg)`,
    );
    section?.style.setProperty('--decor-x', `${(current.x * 3 * movementScale).toFixed(1)}px`);
    section?.style.setProperty('--decor-y', `${(current.y * 2 * movementScale).toFixed(1)}px`);

    parallaxRefs.current.forEach((node, index) => {
      if (!node) return;

      const steps = getStepsFromFront(index, activeIndexRef.current, projects.length);
      const strength = Math.max(0.25, 1 - steps * 0.3);
      const x = current.x * 8 * strength * movementScale;
      const y = current.y * 5 * strength * movementScale;

      node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    });

    if (!settled) {
      parallaxFrameRef.current = window.requestAnimationFrame(applyPointerFrame);
    }
  }, []);

  const startPointerLoop = useCallback(() => {
    if (parallaxFrameRef.current === null) {
      parallaxFrameRef.current = window.requestAnimationFrame(applyPointerFrame);
    }
  }, [applyPointerFrame]);

  const resetPointer = useCallback(() => {
    pointerTargetRef.current = { x: 0, y: 0 };
    startPointerLoop();
  }, [startPointerLoop]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');

    const syncPreferences = () => {
      reducedMotionRef.current = motionQuery.matches;
      isMobileRef.current = mobileQuery.matches;

      if (motionQuery.matches) {
        pointerTargetRef.current = { x: 0, y: 0 };
        pointerCurrentRef.current = { x: 0, y: 0 };
        startPointerLoop();
      }
    };

    syncPreferences();
    motionQuery.addEventListener('change', syncPreferences);
    mobileQuery.addEventListener('change', syncPreferences);

    return () => {
      motionQuery.removeEventListener('change', syncPreferences);
      mobileQuery.removeEventListener('change', syncPreferences);
    };
  }, [startPointerLoop]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (parallaxFrameRef.current !== null) {
        window.cancelAnimationFrame(parallaxFrameRef.current);
      }
      if (rotationTimeoutRef.current !== null) window.clearTimeout(rotationTimeoutRef.current);
      if (clickTimeoutRef.current !== null) window.clearTimeout(clickTimeoutRef.current);
    };
  }, []);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (isMobileRef.current || reducedMotionRef.current || event.pointerType !== 'mouse') return;

    const rect = event.currentTarget.getBoundingClientRect();
    pointerTargetRef.current = {
      x: Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1)),
      y: Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1)),
    };
    startPointerLoop();
  };

  const handleStagePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if ((event.target as HTMLElement).closest('a, button')) return;

    dragRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      pointerType: event.pointerType,
    };
  };

  const handleStagePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    dragRef.current = { ...drag, active: false };

    if (!drag.active) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    const threshold = drag.pointerType === 'mouse' ? 50 : 40;

    if (Math.abs(deltaX) > threshold && Math.abs(deltaX) > Math.abs(deltaY)) {
      suppressClickRef.current = true;

      if (clickTimeoutRef.current !== null) window.clearTimeout(clickTimeoutRef.current);
      clickTimeoutRef.current = window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);

      if (deltaX < 0) showNext();
      else showPrevious();
    }
  };

  const handleStagePointerCancel = () => {
    dragRef.current = { ...dragRef.current, active: false };
  };

  const handleStageClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClickRef.current) return;

    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  };

  const getLayerStyle = (index: number): ProjectLayerStyle => {
    const steps = getStepsFromFront(index, activeIndex, projects.length);

    return {
      '--x-offset': `${-steps * 22}%`,
      '--y-offset': `${steps * 8}px`,
      '--depth': `${-steps * 90}px`,
      '--rotate-y': `${-3 + steps * 8}deg`,
      '--rotate-z': `${0.8 - steps * 1.2}deg`,
      '--scale': `${1 - steps * 0.07}`,
      '--opacity': `${1 - steps * 0.14}`,
      '--z-index': `${projects.length - steps}`,
      '--float-x': `${steps * -2}px`,
      '--float-y': `${steps === 0 ? -6 : -3 - steps}px`,
      '--float-rotate': `${steps === 0 ? 0.45 : Math.max(0.15, 0.35 - steps * 0.1)}deg`,
      '--float-duration': `${7 + index * 0.8}s`,
      '--float-delay': `${index * -1.3}s`,
      '--mobile-x-offset': `${-steps * 18}%`,
      '--mobile-y-offset': `${steps * 6}px`,
      '--mobile-depth': `${-steps * 38}px`,
      '--mobile-rotate-y': `${-2 + steps * 4}deg`,
      '--mobile-rotate-z': `${0.5 - steps * 0.7}deg`,
      '--mobile-scale': `${1 - steps * 0.035}`,
      '--mobile-opacity': `${1 - steps * 0.13}`,
      '--mobile-z-index': `${projects.length - steps}`,
      '--enter-delay': `${steps * 70}ms`,
    };
  };

  const navButtonClass =
    'rounded-full border border-border/60 bg-card/80 p-2 text-muted-foreground shadow-sm transition-colors hover:border-primary/40 hover:text-primary active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50';

  return (
    <section
      ref={sectionRef}
      id="projects"
      className={`${styles.section} py-20 px-4 bg-secondary/30`}
    >
      <div className={styles.container}>
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-balance">
          Featured Projects
        </h2>

        <div
          ref={carouselRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
          className={styles.carousel}
        >
          <div
            onPointerDown={handleStagePointerDown}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerCancel}
            onPointerLeave={handleStagePointerCancel}
            onClickCapture={handleStageClickCapture}
            className={`${styles.stage} cursor-grab active:cursor-grabbing`}
          >
            <div className={styles.entry} data-visible={isVisible}>
              <div
                ref={deckRef}
                className={styles.deck}
                aria-roledescription="Cascading project showcase"
                aria-label="Featured projects"
              >
                {projects.map((project, index) => (
                  <div
                    key={project.id}
                    ref={(node) => {
                      layerRefs.current[index] = node;
                    }}
                    style={getLayerStyle(index)}
                    className={styles.layer}
                  >
                    <div className={styles.entrance}>
                      <div
                        ref={(node) => {
                          parallaxRefs.current[index] = node;
                        }}
                        className={styles.parallax}
                      >
                        <div className={styles.float}>
                          <ProjectCard
                            project={project}
                            active={index === activeIndex}
                            className={styles.projectCard}
                            onOpenDetails={() => openDetails(index)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.sideControls}>
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous project"
              className={`${styles.sideButton} ${styles.sideButtonPrevious} ${navButtonClass}`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={showNext}
              aria-label="Next project"
              className={`${styles.sideButton} ${styles.sideButtonNext} ${navButtonClass}`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous project"
            className={`${styles.mobileNavButton} ${navButtonClass}`}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2" aria-label="Choose a project">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setActive(index, true)}
                aria-label={`Show ${project.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={`h-2 rounded-full transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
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
            className={`${styles.mobileNavButton} ${navButtonClass}`}
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <span className="ml-1 text-xs tabular-nums text-muted-foreground" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <ProjectDetailsModal
        project={detailsIndex === null ? null : projects[detailsIndex]}
        onClose={closeDetails}
      />
    </section>
  );
}
