import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type WheelEvent as ReactWheelEvent } from "react";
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
  const stageRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const elevationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const labelInteraction = useRef<{ hovered: string | null; focused: string | null }>({ hovered: null, focused: null });
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [elevatedId, setElevatedId] = useState<string | null>(null);
  const labelId = busy ? null : hoveredId ?? focusedId;
  const labelIndex = labelId ? projects.findIndex((project) => project.id === labelId) : -1;
  const labelProject = labelIndex >= 0 ? projects[labelIndex] : undefined;

  useEffect(() => () => {
    if (suppressionTimer.current) clearTimeout(suppressionTimer.current);
    if (elevationTimer.current) clearTimeout(elevationTimer.current);
  }, []);

  useEffect(() => {
    if (!labelId) return;
    let animationFrame = 0;
    const positionLabel = () => {
      const label = labelRef.current;
      const frame = stageRef.current?.querySelector<HTMLElement>(`[data-project-id="${labelId}"] .project-cd-frame`);
      if (label && frame) {
        const rect = frame.getBoundingClientRect();
        const width = label.offsetWidth;
        const height = label.offsetHeight;
        const padding = 12;
        const gap = 20;
        const maxLeft = Math.max(padding, window.innerWidth - width - padding);
        let left = Math.min(Math.max(rect.left + (rect.width - width) / 2, padding), maxLeft);
        const above = rect.top - gap - height;
        const below = rect.bottom + gap;
        const top = above >= padding ? above : Math.min(Math.max(padding, below), Math.max(padding, window.innerHeight - height - padding));

        const introText = document.querySelectorAll<HTMLElement>(".projects-intro h1, .projects-intro p");
        for (const element of introText) {
          const range = document.createRange();
          range.selectNodeContents(element);
          const text = range.getBoundingClientRect();
          const overlaps = left < text.right && left + width > text.left && top < text.bottom && top + height > text.top;
          if (overlaps && text.right + gap + width <= window.innerWidth - padding) left = Math.max(left, text.right + gap);
        }
        left = Math.min(left, maxLeft);
        label.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
        label.style.opacity = "1";
      }
      animationFrame = requestAnimationFrame(positionLabel);
    };
    positionLabel();
    return () => {
      cancelAnimationFrame(animationFrame);
      if (labelRef.current) labelRef.current.style.opacity = "0";
    };
  }, [labelId]);

  const elevate = (id: string) => {
    if (elevationTimer.current) clearTimeout(elevationTimer.current);
    setElevatedId(id);
  };

  const settleElevation = (id: string) => {
    const next = labelInteraction.current.hovered ?? labelInteraction.current.focused;
    if (next) {
      elevate(next);
      return;
    }
    if (elevationTimer.current) clearTimeout(elevationTimer.current);
    elevationTimer.current = setTimeout(() => {
      setElevatedId((current) => current === id ? null : current);
    }, 450);
  };

  const onHoverStart = (id: string) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    labelInteraction.current.hovered = id;
    setHoveredId(id);
    elevate(id);
  };
  const onHoverEnd = (id: string) => {
    if (labelInteraction.current.hovered === id) labelInteraction.current.hovered = null;
    setHoveredId((current) => current === id ? null : current);
    settleElevation(id);
  };
  const onFocusStart = (id: string) => {
    labelInteraction.current.focused = id;
    setFocusedId(id);
    elevate(id);
  };
  const onFocusEnd = (id: string) => {
    if (labelInteraction.current.focused === id) labelInteraction.current.focused = null;
    setFocusedId((current) => current === id ? null : current);
    settleElevation(id);
  };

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
        ref={stageRef}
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
              elevated={elevatedId === project.id}
              onHoverStart={onHoverStart}
              onHoverEnd={onHoverEnd}
              onFocusStart={onFocusStart}
              onFocusEnd={onFocusEnd}
              onOpen={openProject}
            />
          );
        })}
        </div>
      </div>

      {labelProject && (
        <span ref={labelRef} className="project-cd-label" data-label-for={labelProject.id} aria-hidden="true">
          <span className="project-cd-label-title">{labelProject.title}</span>
          <span className="project-cd-label-meta">{labelProject.category} · {String(labelIndex + 1).padStart(2, "0")}</span>
        </span>
      )}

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
