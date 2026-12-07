import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { ProjectRecord } from "@/lib/projects";
import { publicationArchive } from "@/lib/publications";
import { PublicationBook } from "./PublicationBook";

type PublicationArchiveProps = {
  projects: ProjectRecord[];
  active: number;
  selectedId: string | undefined;
  busy: boolean;
  /** While true (entrance sequence) hover, focus and taps cannot change the featured book. */
  locked?: boolean;
  onActiveChange: (index: number) => void;
  onOpen: (project: ProjectRecord, index: number, element: HTMLButtonElement) => void;
};

type LayoutEntry = { entry: (typeof publicationArchive)[number]; left: number; width: number };
type TrackStyle = CSSProperties & { width: number; transform: string };

export function PublicationArchive({
  projects,
  active,
  selectedId,
  busy,
  locked = false,
  onActiveChange,
  onOpen,
}: PublicationArchiveProps) {
  const hoverArmed = useRef(!locked);

  // After the entrance, a stationary cursor must move before hover can pick a book.
  useEffect(() => {
    if (locked) {
      hoverArmed.current = false;
      return;
    }
    if (hoverArmed.current) return;
    const arm = () => {
      hoverArmed.current = true;
    };
    window.addEventListener("pointermove", arm, { once: true });
    return () => window.removeEventListener("pointermove", arm);
  }, [locked]);
  const stageRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      setViewportWidth(stage.clientWidth);
      setViewportHeight(window.innerHeight);
      setCompact(window.matchMedia("(max-width: 767px)").matches);
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(stage);
    window.addEventListener("resize", measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const gap = compact ? 6 : 12;
  const activeProject = projects[active];
  const widestCollection = useMemo(
    () => Math.max(...projects.map((project) => publicationArchive.reduce(
      (sum, entry) => sum + (entry.projectId === project.id ? entry.coverWidth : entry.spineWidth),
      0,
    ))) + gap * (publicationArchive.length - 1),
    [gap, projects],
  );
  const tallestBook = Math.max(...publicationArchive.map((entry) => entry.height));
  const preferredScale = compact ? 0.9 : viewportWidth >= 1600 ? 1.08 : 1;
  const widthFitScale = viewportWidth > 0 ? (viewportWidth - (compact ? 8 : 32)) / widestCollection : 1;
  const targetHeight = compact ? 390 : Math.min(500, viewportHeight * 0.52 || 500);
  const heightFitScale = viewportHeight > 0 ? targetHeight / tallestBook : 1;
  const scale = Math.max(0.35, Math.min(preferredScale, widthFitScale, heightFitScale));

  const layout = useMemo(() => {
    let cursor = 0;
    const entries: LayoutEntry[] = publicationArchive.map((entry) => {
      const restingWidth = entry.projectId === activeProject?.id ? entry.coverWidth : entry.spineWidth;
      const width = Math.max(compact ? 24 : 18, Math.round(restingWidth * scale));
      const item = { entry, left: cursor, width };
      cursor += width + gap;
      return item;
    });
    return { entries, totalWidth: Math.max(0, cursor - gap) };
  }, [activeProject?.id, compact, gap, scale]);

  const trackOffset = viewportWidth > 0 ? (viewportWidth - layout.totalWidth) / 2 : 0;
  const trackStyle: TrackStyle = {
    width: layout.totalWidth,
    transform: `translate3d(${trackOffset}px, 0, 0)`,
  };

  const reveal = (index: number) => {
    if (!busy && !locked && index !== active) onActiveChange(index);
  };

  const hoverReveal = (index: number) => {
    if (hoverArmed.current) reveal(index);
  };

  const activate = (project: ProjectRecord, index: number, element: HTMLButtonElement) => {
    if (busy || locked) return;
    if (index !== active) {
      onActiveChange(index);
      return;
    }
    onOpen(project, index, element);
  };

  return (
    <section className="publication-collection" aria-label="Interactive project publication archive">
      <p id="publication-instructions" className="sr-only">
        Tab to a publication to reveal its cover, then press Enter or Space to open it. On touch
        screens, tap a spine to reveal it and tap again to open it.
      </p>
      <div
        ref={stageRef}
        className={`publication-stage ${busy ? "is-busy" : ""} ${locked ? "is-entering" : ""}`}
        role="region"
        aria-roledescription="bookshelf"
        aria-label={`Project publications. Revealed: ${activeProject?.title ?? "None"}.`}
        aria-describedby="publication-instructions"
        aria-busy={busy}
      >
        <div className="publication-track" style={trackStyle}>
          {layout.entries.map(({ entry, left, width }) => {
            const projectIndex = projects.findIndex((project) => project.id === entry.projectId);
            const project = projectIndex >= 0 ? projects[projectIndex] : undefined;
            const selected = projectIndex === active;
            return (
              <PublicationBook
                key={entry.id}
                entry={entry}
                project={project}
                projectIndex={projectIndex}
                selected={selected}
                opening={selected && selectedId === project?.id}
                busy={busy}
                left={left}
                width={width}
                scale={scale}
                compact={compact}
                onReveal={reveal}
                onHoverReveal={hoverReveal}
                onActivate={activate}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
