import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectRecord } from "@/lib/projects";
import { buildShelf, publicationArchive } from "@/lib/publications";
import { PublicationBook } from "./PublicationBook";

type PublicationArchiveProps = {
  projects: ProjectRecord[];
  active: number;
  selectedId: string | undefined;
  busy: boolean;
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
  onActiveChange,
  onOpen,
}: PublicationArchiveProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      setViewportWidth(stage.clientWidth);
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

  const gap = compact ? 10 : 12;
  const preferredScale = compact ? 0.78 : viewportWidth >= 1600 ? 1.08 : 1;
  // Widen only resting project spines; covers, heights and phone proportions stay unchanged.
  const projectEntries = useMemo(
    () => publicationArchive
      .filter((entry) => entry.type === "project")
      .map((entry) => ({ ...entry, spineWidth: entry.spineWidth * (compact ? 1 : 1.25) })),
    [compact],
  );
  const projectsResting = projectEntries.reduce((sum, e) => sum + e.spineWidth, 0);
  const projectsFitScale =
    viewportWidth > 0
      ? (viewportWidth - (compact ? 24 : 48) - gap * (projectEntries.length - 1)) / projectsResting
      : 1;
  const scale = Math.min(preferredScale, projectsFitScale);
  const visibleItems = useMemo(() => {
    if (compact) return projectEntries;
    // Add fillers until each side reaches past the viewport edge (outermost books may clip).
    const projectsWidth = projectsResting * scale + gap * (projectEntries.length - 1);
    const sideNeeded = Math.max(0, (viewportWidth - projectsWidth) / 2) + 60;
    const averageFiller = 40 * scale + gap;
    const perSide = Math.max(5, Math.min(60, Math.ceil(sideNeeded / averageFiller)));
    return buildShelf(perSide).map((entry) =>
      entry.type === "project" ? { ...entry, spineWidth: entry.spineWidth * 1.25 } : entry,
    );
  }, [compact, gap, projectEntries, projectsResting, scale, viewportWidth]);

  const layout = useMemo(() => {
    let cursor = 0;
    const entries: LayoutEntry[] = visibleItems.map((entry) => {
      const width = Math.max(18, Math.round(entry.spineWidth * scale));
      const item = { entry, left: cursor, width };
      cursor += width + gap;
      return item;
    });
    return { entries, totalWidth: Math.max(0, cursor - gap) };
  }, [gap, scale, visibleItems]);

  const activeProject = projects[active];
  const activeLayout = layout.entries.find(
    (item) => item.entry.type === "project" && item.entry.projectId === activeProject?.id,
  );
  const projectLayouts = layout.entries.filter((item) => item.entry.type === "project");
  const groupStart = projectLayouts[0]?.left ?? 0;
  const lastProject = projectLayouts[projectLayouts.length - 1];
  const groupEnd = lastProject ? lastProject.left + lastProject.width : layout.totalWidth;
  let trackOffset = viewportWidth > 0 ? viewportWidth / 2 - (groupStart + groupEnd) / 2 : 0;
  if (compact && viewportWidth > 0 && activeLayout) {
    trackOffset = viewportWidth / 2 - (activeLayout.left + activeLayout.width / 2);
  }
  const trackStyle: TrackStyle = {
    width: layout.totalWidth,
    transform: `translate3d(${trackOffset}px, 0, 0)`,
  };

  const navigate = (direction: -1 | 1) => {
    if (busy) return;
    onActiveChange(Math.max(0, Math.min(projects.length - 1, active + direction)));
  };

  const reveal = (index: number) => {
    if (!busy && index !== active) onActiveChange(index);
  };

  const activate = (project: ProjectRecord, index: number, element: HTMLButtonElement) => {
    if (busy) return;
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
        className={`publication-stage ${busy ? "is-busy" : ""}`}
        role="region"
        aria-roledescription="bookshelf"
        aria-label={`Project publications. Revealed: ${activeProject?.title ?? "None"}.`}
        aria-describedby="publication-instructions"
        aria-busy={busy}
      >
        <div className="publication-track" style={trackStyle}>
          {layout.entries.map(({ entry, left, width }) => {
            const projectIndex =
              entry.type === "project"
                ? projects.findIndex((project) => project.id === entry.projectId)
                : -1;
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
                centerCover={compact}
                onReveal={reveal}
                onActivate={activate}
              />
            );
          })}
        </div>
      </div>

      <div className="publication-navigation">
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Previous publication"
          disabled={busy || active === 0}
          onClick={() => navigate(-1)}
          className="publication-control-button"
        >
          <ArrowLeft size={18} />
        </Button>
        <div className="publication-status" aria-live="polite">
          <span className="publication-status-index">
            {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
          <span className="publication-status-title">{activeProject?.title}</span>
          <span className="publication-status-category">{activeProject?.category}</span>
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Next publication"
          disabled={busy || active === projects.length - 1}
          onClick={() => navigate(1)}
          className="publication-control-button"
        >
          <ArrowRight size={18} />
        </Button>
      </div>
      <p className="publication-hint">
        <span className="publication-hint-desktop">Hover or focus a spine to reveal · Click to open</span>
        <span className="publication-hint-touch">Tap a spine to reveal · Tap again to open</span>
      </p>
    </section>
  );
}
