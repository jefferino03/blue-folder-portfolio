import { useRef, type CSSProperties } from "react";
import type { ProjectRecord } from "@/lib/projects";
import type { PublicationEntry } from "@/lib/publications";

type PublicationBookProps = {
  entry: PublicationEntry;
  project: ProjectRecord | undefined;
  projectIndex: number;
  selected: boolean;
  opening: boolean;
  busy: boolean;
  left: number;
  width: number;
  scale: number;
  centerCover: boolean;
  onReveal: (index: number) => void;
  onActivate: (project: ProjectRecord, index: number, element: HTMLButtonElement) => void;
};

type PublicationStyle = CSSProperties & Record<`--${string}`, string | number>;

export function PublicationBook({
  entry,
  project,
  projectIndex,
  selected,
  opening,
  busy,
  left,
  width,
  scale,
  centerCover,
  onReveal,
  onActivate,
}: PublicationBookProps) {
  const pointerSelection = useRef<{ pointerType: string; wasSelected: boolean } | null>(null);
  const height = Math.round(entry.height * scale);
  const coverWidth = Math.round(entry.coverWidth * scale);
  const spineWidth = Math.max(18, Math.round(entry.spineWidth * scale));
  const title = entry.type === "project" ? (project?.title ?? "Project") : entry.title;
  const category =
    entry.type === "project" ? (project?.category ?? "Creative project") : entry.volume;
  const number =
    entry.type === "project" ? String(projectIndex + 1).padStart(2, "0") : entry.volume;
  const coverShift = selected && centerCover ? (spineWidth - coverWidth) / 2 : 0;
  const style: PublicationStyle = {
    left,
    width,
    "--book-height": `${height}px`,
    "--book-cover-width": `${coverWidth}px`,
    "--book-spine-width": `${spineWidth}px`,
    "--book-turn": selected ? "0deg" : "90deg",
    "--book-lean": `${selected ? 0 : entry.lean}deg`,
    "--book-shift": `${coverShift}px`,
    "--book-lift": selected ? "-6px" : "0px",
    "--book-pull": selected ? "30px" : "0px",
    "--book-scale": opening ? 1.02 : 1,
    "--book-layer": selected ? 5 : 1,
  };
  const className = `publication-item ${entry.type === "decorative" ? "is-decorative" : "is-project"} ${selected ? "is-selected" : ""} ${opening ? "is-opening" : ""}`;
  const faces = (
    <>
      <span className={`publication-front publication-theme-${entry.theme}`} aria-hidden="true">
        <span className="publication-cover-kicker">
          JEFF.ARCHIVE <span>{number}</span>
        </span>
        <span
          className={`publication-cover-art${project?.coverLogo ? " publication-cover-art--logo" : ""}`}
        >
          {project?.coverLogo ? (
            <img className="publication-cover-logo" src={project.coverLogo} alt="" />
          ) : null}
        </span>
        <span className="publication-cover-title">{title}</span>
        <span className="publication-cover-category">{category}</span>
      </span>
      <span className={`publication-back publication-theme-${entry.theme}`} aria-hidden="true" />
      <span className={`publication-spine publication-theme-${entry.theme}`} aria-hidden="true">
        <span className="publication-spine-number">{number}</span>
        <span className="publication-spine-title">{title}</span>
        <span className="publication-spine-mark">JA</span>
      </span>
      <span className="publication-pages" aria-hidden="true" />
    </>
  );

  if (entry.type === "decorative") {
    return (
      <div className={className} style={style} aria-hidden="true">
        <div className="publication-book">{faces}</div>
      </div>
    );
  }

  const open = (element: HTMLButtonElement) => {
    if (!project) return;
    const gesture = pointerSelection.current;
    pointerSelection.current = null;
    if (gesture && gesture.pointerType !== "mouse" && !gesture.wasSelected) {
      onReveal(projectIndex);
      return;
    }
    onActivate(project, projectIndex, element);
  };

  const recordPointer = (pointerType: string) => {
    pointerSelection.current = { pointerType, wasSelected: selected };
  };

  return (
    <div className={className} style={style} data-publication-id={entry.id}>
      <div className="publication-book">{faces}</div>
      {selected && (
        <button
          type="button"
          className="publication-cover-target"
          aria-hidden="true"
          tabIndex={-1}
          disabled={busy}
          onPointerDown={(event) => recordPointer(event.pointerType)}
          onClick={(event) => open(event.currentTarget)}
        />
      )}
      <button
        type="button"
        className="publication-hit-target"
        data-project-index={projectIndex}
        aria-label={selected ? `Open ${title} project` : `Reveal ${title} publication`}
        aria-current={selected ? "true" : undefined}
        disabled={busy}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") onReveal(projectIndex);
        }}
        onFocus={() => onReveal(projectIndex)}
        onPointerDown={(event) => recordPointer(event.pointerType)}
        onClick={(event) => open(event.currentTarget)}
      />
    </div>
  );
}
