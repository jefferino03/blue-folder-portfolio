import { useEffect, useRef, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type WheelEvent as ReactWheelEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectRecord } from "@/lib/projects";
import { CdCase, type CdInteraction } from "./CdCase";

type CdCarouselProps = {
  projects: ProjectRecord[];
  active: number;
  selectedId: string | undefined;
  busy: boolean;
  onActiveChange: (index: number) => void;
  onOpen: (project: ProjectRecord, index: number, element: HTMLButtonElement) => void;
};

export function CdCarousel({ projects, active, selectedId, busy, onActiveChange, onOpen }: CdCarouselProps) {
  const gesture = useRef({ pointerId: null as number | null, x: 0, y: 0, dragged: false });
  const suppressClick = useRef(false);
  const suppressionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastWheel = useRef(0);

  useEffect(() => () => {
    if (suppressionTimer.current) clearTimeout(suppressionTimer.current);
  }, []);

  const navigate = (direction: number) => {
    if (busy) return;
    onActiveChange((active + direction + projects.length) % projects.length);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (busy || event.button !== 0) return;
    gesture.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, dragged: false };
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (gesture.current.pointerId !== event.pointerId || gesture.current.dragged) return;
    if (Math.hypot(event.clientX - gesture.current.x, event.clientY - gesture.current.y) <= 8) return;
    gesture.current.dragged = true;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const finishGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (gesture.current.pointerId !== event.pointerId) return;
    const dx = event.clientX - gesture.current.x;
    const dy = event.clientY - gesture.current.y;
    if (gesture.current.dragged) {
      suppressClick.current = true;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) navigate(dx < 0 ? 1 : -1);
      suppressionTimer.current = setTimeout(() => { suppressClick.current = false; }, 250);
    }
    gesture.current.pointerId = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const onWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (busy || Math.abs(event.deltaX) < 18 || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    const now = Date.now();
    if (now - lastWheel.current < 400) return;
    lastWheel.current = now;
    navigate(event.deltaX > 0 ? 1 : -1);
  };

  const openProject = (project: ProjectRecord, index: number, element: HTMLButtonElement, interaction: CdInteraction) => {
    if (interaction === "touch" && index !== active) {
      onActiveChange(index);
      return;
    }
    onOpen(project, index, element);
  };

  return (
    <section className="projects-carousel" aria-label="Interactive project CD collection">
      <div
        className={`project-cd-stage relative outline-none ${busy ? "is-pulling" : ""}`}
        role="region"
        aria-roledescription="carousel"
        aria-label="Project CDs. Drag, swipe, or use the left and right arrow keys to browse."
        aria-busy={busy}
        tabIndex={busy ? -1 : 0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); navigate(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); navigate(1); }
          if (event.key === "Home") { event.preventDefault(); if (!busy) onActiveChange(0); }
          if (event.key === "End") { event.preventDefault(); if (!busy) onActiveChange(projects.length - 1); }
        }}
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishGesture}
        onPointerCancel={finishGesture}
        onClickCapture={(event: ReactMouseEvent<HTMLDivElement>) => {
          if (!suppressClick.current) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClick.current = false;
        }}
      >
        <div className="project-cd-row">
        {projects.map((project, index) => {
          const offset = (index - active + projects.length) % projects.length;
          return (
            <CdCase
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
              offset={offset}
              active={offset === 0}
              pulling={selectedId === project.id}
              busy={busy}
              onOpen={openProject}
            />
          );
        })}
        </div>
      </div>

      <div className="projects-carousel-controls mx-auto flex max-w-[1120px] flex-col items-center gap-2">
        <div className="flex items-center gap-5">
          <Button type="button" variant="outline" size="icon" aria-label="Previous project" disabled={busy} onClick={() => navigate(-1)} className="size-11 rounded-full bg-paper"><ArrowLeft size={18} /></Button>
          <div className="min-w-28 text-center" aria-live="polite">
            <p className="text-xs font-semibold tracking-[0.16em]">{String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</p>
            <p className="mt-1 truncate font-serif text-lg">{projects[active]?.title}</p>
          </div>
          <Button type="button" variant="outline" size="icon" aria-label="Next project" disabled={busy} onClick={() => navigate(1)} className="size-11 rounded-full bg-paper"><ArrowRight size={18} /></Button>
        </div>
        <div className="flex items-center" aria-label="Choose a project">
          {projects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-label={`Go to ${project.title}`}
              aria-current={active === index ? "true" : undefined}
              disabled={busy}
              onClick={() => onActiveChange(index)}
              className="flex size-10 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className={`h-2.5 rounded-full transition-[width,background-color] ${active === index ? "w-7 bg-folder" : "w-2.5 bg-border hover:bg-kraft"}`} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
