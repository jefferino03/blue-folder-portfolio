import type { CSSProperties } from "react";
import { BookOpen, Camera, Film, Layers3, Shirt, Smartphone, type LucideIcon } from "lucide-react";
import type { ProjectCoverTheme, ProjectRecord } from "@/lib/projects";

const coverIcons: Record<ProjectCoverTheme, LucideIcon> = {
  film: Film,
  shortform: Smartphone,
  zine: BookOpen,
  design: Layers3,
  photography: Camera,
  fashion: Shirt,
};

export type CdInteraction = "keyboard" | "mouse" | "touch";

type CdCaseProps = {
  project: ProjectRecord;
  index: number;
  total: number;
  offset: number;
  active: boolean;
  pulling: boolean;
  busy: boolean;
  elevated: boolean;
  onHoverStart: (id: string) => void;
  onHoverEnd: (id: string) => void;
  onFocusStart: (id: string) => void;
  onFocusEnd: (id: string) => void;
  onOpen: (project: ProjectRecord, index: number, element: HTMLButtonElement, interaction: CdInteraction) => void;
};

export function CdCase({ project, index, total, offset, active, pulling, busy, elevated, onHoverStart, onHoverEnd, onFocusStart, onFocusEnd, onOpen }: CdCaseProps) {
  const Icon = coverIcons[project.coverTheme];
  const style = {
    "--cd-depth": offset,
    "--cd-opacity": offset > 3 ? 0.55 : 1,
    zIndex: pulling ? 40 : elevated ? 35 : 30 - offset,
  } as CSSProperties;

  return (
    <button
      type="button"
      data-project-id={project.id}
      data-depth={offset}
      aria-label={`Open ${project.title}, project ${index + 1} of ${total}`}
      aria-current={active ? "true" : undefined}
      disabled={busy}
      onMouseEnter={() => onHoverStart(project.id)}
      onMouseLeave={() => onHoverEnd(project.id)}
      onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) onFocusStart(project.id); }}
      onBlur={() => onFocusEnd(project.id)}
      onClick={(event) => {
        const pointerType = event.nativeEvent instanceof PointerEvent ? event.nativeEvent.pointerType : "";
        const interaction: CdInteraction = event.detail === 0 ? "keyboard" : pointerType === "touch" ? "touch" : "mouse";
        onOpen(project, index, event.currentTarget, interaction);
      }}
      style={style}
      className={`project-cd-position cursor-pointer text-left outline-none disabled:cursor-wait ${active ? "is-active" : ""} ${pulling ? "is-retrieved" : ""}`}
    >
      <span className="project-cd-body">
        <span className="project-cd-face project-cd-back" aria-hidden="true" />
        <span className="project-cd-side project-cd-side-left" aria-hidden="true" />
        <span className="project-cd-side project-cd-side-right" aria-hidden="true" />
        <span className="project-cd-top" aria-hidden="true" />
        <span className="project-cd-face project-cd-frame overflow-hidden">
          <span className="project-cd-spine absolute bottom-[calc(var(--cd-size)*0.0335)] left-[calc(var(--cd-size)*0.0152)] top-[calc(var(--cd-size)*0.0335)] flex w-[calc(var(--cd-size)*0.055)] items-center justify-center rounded-[calc(var(--cd-size)*0.009)]" aria-hidden="true">
            <span className="project-cd-spine-label text-[calc(var(--cd-size)*0.021)] font-semibold tracking-[0.14em]">JEFF.ARCHIVE</span>
          </span>
          <span className={`project-cover project-cover-${project.coverTheme} absolute bottom-[calc(var(--cd-size)*0.0366)] left-[calc(var(--cd-size)*0.0854)] right-[calc(var(--cd-size)*0.0366)] top-[calc(var(--cd-size)*0.0366)] overflow-hidden rounded-[calc(var(--cd-size)*0.009)]`}>
            {project.coverImage ? (
              <img src={project.coverImage} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="relative flex h-full flex-col justify-between p-[8%]">
                <span className="project-cover-orbit" aria-hidden="true" />
                <span className="relative text-[calc(var(--cd-size)*0.0244)] font-bold tracking-[0.15em]">PROJECT {String(index + 1).padStart(2, "0")}</span>
                <span className="relative flex flex-col items-start gap-[8%]">
                  <Icon className="project-cover-icon" strokeWidth={1.15} aria-hidden="true" />
                  <span className="project-cover-title font-serif leading-[0.95]">{project.title}</span>
                </span>
                <span className="relative flex items-end justify-between gap-[calc(var(--cd-size)*0.024)] text-[calc(var(--cd-size)*0.0213)] font-semibold uppercase tracking-[0.1em]">
                  <span>{project.category}</span>
                  <span>Temporary</span>
                </span>
              </span>
            )}
          </span>
          <span className="project-cd-reflection pointer-events-none absolute inset-0" aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
