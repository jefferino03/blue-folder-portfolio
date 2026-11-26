import type { CSSProperties } from "react";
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
  onActivate,
}: PublicationBookProps) {
  const height = Math.round(entry.height * scale);
  const coverWidth = Math.round(entry.coverWidth * scale);
  const spineWidth = Math.max(18, Math.round(entry.spineWidth * scale));
  const title = entry.type === "project" ? (project?.title ?? "Project") : entry.title;
  const category =
    entry.type === "project" ? (project?.category ?? "Creative project") : entry.volume;
  const number =
    entry.type === "project" ? String(projectIndex + 1).padStart(2, "0") : entry.volume;
  const style: PublicationStyle = {
    left,
    width,
    zIndex: selected ? 5 : 1,
    transform: `rotateZ(${selected ? 0 : entry.lean}deg)`,
    "--book-height": `${height}px`,
    "--book-cover-width": `${coverWidth}px`,
    "--book-spine-width": `${spineWidth}px`,
    "--book-turn": selected ? "0deg" : "90deg",
  };
  const className = `publication-item ${entry.type === "decorative" ? "is-decorative" : "is-project"} ${selected ? "is-selected" : ""} ${opening ? "is-opening" : ""}`;
  const faces = (
    <>
      <span className={`publication-front publication-theme-${entry.theme}`} aria-hidden="true">
        <span className="publication-cover-kicker">
          JEFF.ARCHIVE <span>{number}</span>
        </span>
        <span className="publication-cover-art" />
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

  return (
    <div className={className} style={style} data-publication-id={entry.id}>
      <button
        type="button"
        className="publication-book publication-button"
        data-project-index={projectIndex}
        aria-label={selected ? `Open ${title} project` : `Select ${title} publication`}
        aria-current={selected ? "true" : undefined}
        disabled={busy}
        tabIndex={-1}
        onClick={(event) => {
          if (!project) return;
          onActivate(project, projectIndex, event.currentTarget);
        }}
      >
        {faces}
      </button>
    </div>
  );
}
