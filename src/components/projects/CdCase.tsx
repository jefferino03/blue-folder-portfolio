import type { CSSProperties } from "react";
import { BookOpen, Camera, Film, Layers3, Smartphone, type LucideIcon } from "lucide-react";
import type { ProjectCoverTheme, ProjectRecord } from "@/lib/projects";

const coverIcons: Record<ProjectCoverTheme, LucideIcon> = {
  film: Film,
  shortform: Smartphone,
  zine: BookOpen,
  design: Layers3,
  photography: Camera,
};

type CdCaseProps = {
  project: ProjectRecord;
  index: number;
  total: number;
  offset: number;
  active: boolean;
  pulling: boolean;
  busy: boolean;
  onOpen: (project: ProjectRecord, index: number, element: HTMLButtonElement) => void;
};

export function CdCase({ project, index, total, offset, active, pulling, busy, onOpen }: CdCaseProps) {
  const Icon = coverIcons[project.coverTheme];
  const style = {
    "--cd-depth": offset,
    "--cd-opacity": offset > 3 ? 0.55 : 1,
    zIndex: pulling ? 40 : 30 - offset,
  } as CSSProperties;

  return (
    <button
      type="button"
      data-project-id={project.id}
      data-depth={offset}
      aria-label={`Open ${project.title}, project ${index + 1} of ${total}`}
      aria-current={active ? "true" : undefined}
      disabled={busy}
      onClick={(event) => onOpen(project, index, event.currentTarget)}
      style={style}
      className={`project-cd-position cursor-pointer text-left outline-none disabled:cursor-wait ${active ? "is-active" : ""} ${pulling ? "is-retrieved" : ""}`}
    >
      <span className="project-cd-body">
        <span className="project-cd-face project-cd-back" aria-hidden="true" />
        <span className="project-cd-side project-cd-side-left" aria-hidden="true" />
        <span className="project-cd-side project-cd-side-right" aria-hidden="true" />
        <span className="project-cd-top" aria-hidden="true" />
        <span className="project-cd-face project-cd-frame overflow-hidden">
          <span className="project-cd-spine absolute bottom-[11px] left-[5px] top-[11px] flex w-[18px] items-center justify-center rounded-[3px]" aria-hidden="true">
            <span className="project-cd-spine-label text-[7px] font-semibold tracking-[0.14em]">JEFF.ARCHIVE</span>
          </span>
          <span className={`project-cover project-cover-${project.coverTheme} absolute bottom-[12px] left-[28px] right-[12px] top-[12px] overflow-hidden rounded-[3px]`}>
            {project.coverImage ? (
              <img src={project.coverImage} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="relative flex h-full flex-col justify-between p-[8%]">
                <span className="project-cover-orbit" aria-hidden="true" />
                <span className="relative text-[8px] font-bold tracking-[0.15em] sm:text-[9px]">PROJECT {String(index + 1).padStart(2, "0")}</span>
                <span className="relative flex flex-col items-start gap-[8%]">
                  <Icon className="project-cover-icon" strokeWidth={1.15} aria-hidden="true" />
                  <span className="project-cover-title font-serif leading-[0.95]">{project.title}</span>
                </span>
                <span className="relative flex items-end justify-between gap-2 text-[7px] font-semibold uppercase tracking-[0.1em] sm:text-[8px]">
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
