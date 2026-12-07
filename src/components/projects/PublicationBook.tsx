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
  compact: boolean;
  onReveal: (index: number) => void;
  onHoverReveal: (index: number) => void;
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
  compact,
  onReveal,
  onHoverReveal,
  onActivate,
}: PublicationBookProps) {
  const pointerSelection = useRef<{ pointerType: string; wasSelected: boolean } | null>(null);
  const height = Math.round(entry.height * scale);
  const coverWidth = Math.round(entry.coverWidth * scale);
  const spineWidth = Math.max(18, Math.round(entry.spineWidth * scale));
  const title = project?.title ?? "Project";
  const category = project?.category ?? "Creative project";
  const number = String(projectIndex + 1).padStart(2, "0");
  // Phones retain a quieter version of each angle so the visible cover slivers stay readable.
  const restingTurn = compact ? 90 + (entry.restingTurn - 90) / 4 : entry.restingTurn;
  const style: PublicationStyle = {
    left,
    width,
    "--book-height": `${height}px`,
    "--book-cover-width": `${coverWidth}px`,
    "--book-spine-width": `${spineWidth}px`,
    "--book-turn": selected ? "0deg" : `${restingTurn}deg`,
    "--book-lean": `${selected ? 0 : entry.lean}deg`,
    "--book-lift": selected ? "-4px" : "0px",
    "--book-pull": selected ? "18px" : "0px",
    "--book-scale": opening ? 1.02 : 1,
    "--book-layer": selected ? 5 : 1,
  };
  const className = `publication-item is-project ${selected ? "is-selected" : ""} ${opening ? "is-opening" : ""}`;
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
      <span className="publication-fore-edge" aria-hidden="true" />
    </>
  );

  if (!project) return null;

  const open = (element: HTMLButtonElement) => {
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
          if (event.pointerType === "mouse") onHoverReveal(projectIndex);
        }}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse" && !selected) onHoverReveal(projectIndex);
        }}
        onFocus={() => onReveal(projectIndex)}
        onPointerDown={(event) => recordPointer(event.pointerType)}
        onClick={(event) => open(event.currentTarget)}
      />
    </div>
  );
}
