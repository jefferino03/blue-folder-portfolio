import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectRecord } from "@/lib/projects";
import { publicationArchive, type PublicationEntry } from "@/lib/publications";
import { PublicationBook } from "./PublicationBook";

type PublicationArchiveProps = {
  projects: ProjectRecord[];
  active: number;
  selectedId: string | undefined;
  busy: boolean;
  onActiveChange: (index: number) => void;
  onOpen: (project: ProjectRecord, index: number, element: HTMLButtonElement) => void;
};

type LayoutEntry = { entry: PublicationEntry; left: number; width: number };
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
  const suppressionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gesture = useRef({
    pointerId: null as number | null,
    x: 0,
    y: 0,
    dragged: false,
    cancelled: false,
  });
  const suppressClick = useRef(false);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [compact, setCompact] = useState(false);
  const [edgeDirection, setEdgeDirection] = useState<-1 | 0 | 1>(0);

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

  useEffect(
    () => () => {
      if (suppressionTimer.current) clearTimeout(suppressionTimer.current);
    },
    [],
  );

  useEffect(() => {
    if (busy || edgeDirection === 0) return;
    const atBoundary =
      (active === 0 && edgeDirection === -1) ||
      (active === projects.length - 1 && edgeDirection === 1);
    if (atBoundary) return;
    const timer = window.setTimeout(() => onActiveChange(active + edgeDirection), 780);
    return () => window.clearTimeout(timer);
  }, [active, busy, edgeDirection, onActiveChange, projects.length]);

  const visibleItems = useMemo(
    () =>
      compact ? publicationArchive.filter((entry) => entry.type === "project") : publicationArchive,
    [compact],
  );
  const scale = compact
    ? 0.78
    : viewportWidth > 0 && viewportWidth < 1100
      ? 0.9
      : viewportWidth >= 1600
        ? 1.08
        : 1;
  const layout = useMemo(() => {
    const widths = visibleItems.map((entry) => {
      const selected = entry.type === "project" && entry.projectId === projects[active]?.id;
      return Math.round((selected ? entry.coverWidth : entry.spineWidth) * scale);
    });
    const widthSum = widths.reduce((sum, width) => sum + width, 0);
    const desiredGap =
      viewportWidth > 0 && visibleItems.length > 1
        ? (viewportWidth + 72 - widthSum) / (visibleItems.length - 1)
        : 14;
    const gap = compact ? 14 : Math.max(12, Math.min(34, desiredGap));
    let cursor = 0;
    const entries: LayoutEntry[] = visibleItems.map((entry, index) => {
      const width = widths[index] ?? 0;
      const item = { entry, left: cursor, width };
      cursor += width + gap;
      return item;
    });
    return { entries, totalWidth: Math.max(0, cursor - gap) };
  }, [active, compact, projects, scale, viewportWidth, visibleItems]);

  const activeProject = projects[active];
  const activeLayout = layout.entries.find(
    (item) => item.entry.type === "project" && item.entry.projectId === activeProject?.id,
  );
  let trackOffset = 0;
  if (viewportWidth > 0 && activeLayout) {
    const centred = viewportWidth / 2 - (activeLayout.left + activeLayout.width / 2);
    if (compact) {
      trackOffset = centred;
    } else {
      const maximum = -32;
      const minimum = Math.min(maximum, viewportWidth - layout.totalWidth + 32);
      trackOffset = Math.max(minimum, Math.min(maximum, centred));
    }
  }
  const trackStyle: TrackStyle = {
    width: layout.totalWidth,
    transform: `translate3d(${trackOffset}px, 0, 0)`,
  };

  const navigate = (direction: -1 | 1) => {
    if (busy) return;
    setEdgeDirection(0);
    onActiveChange(Math.max(0, Math.min(projects.length - 1, active + direction)));
  };

  const activate = (project: ProjectRecord, index: number, element: HTMLButtonElement) => {
    if (busy) return;
    setEdgeDirection(0);
    if (index !== active) {
      onActiveChange(index);
      return;
    }
    onOpen(project, index, element);
  };

  const openActive = () => {
    if (busy || !activeProject) return;
    const element = stageRef.current?.querySelector<HTMLButtonElement>(
      `[data-project-index="${active}"]`,
    );
    if (element) onOpen(activeProject, active, element);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      navigate(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      navigate(1);
    }
    if (event.key === "Home") {
      event.preventDefault();
      if (!busy) onActiveChange(0);
    }
    if (event.key === "End") {
      event.preventDefault();
      if (!busy) onActiveChange(projects.length - 1);
    }
    if ((event.key === "Enter" || event.key === " ") && event.target === event.currentTarget) {
      event.preventDefault();
      openActive();
    }
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      if (busy || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      const bounds = event.currentTarget.getBoundingClientRect();
      const position = (event.clientX - bounds.left) / bounds.width;
      setEdgeDirection(position < 0.25 ? -1 : position > 0.75 ? 1 : 0);
      return;
    }
    if (gesture.current.pointerId !== event.pointerId || gesture.current.cancelled) return;
    const dx = event.clientX - gesture.current.x;
    const dy = event.clientY - gesture.current.y;
    if (!gesture.current.dragged && Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
      gesture.current.cancelled = true;
      return;
    }
    if (!gesture.current.dragged && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
      gesture.current.dragged = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const finishGesture = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (gesture.current.pointerId !== event.pointerId) return;
    const dx = event.clientX - gesture.current.x;
    if (gesture.current.dragged) {
      suppressClick.current = true;
      if (Math.abs(dx) > 44) navigate(dx < 0 ? 1 : -1);
      suppressionTimer.current = setTimeout(() => {
        suppressClick.current = false;
      }, 280);
    }
    gesture.current.pointerId = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId))
      event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return (
    <section
      className="publication-collection"
      aria-label="Interactive project publication archive"
    >
      <p id="publication-instructions" className="sr-only">
        Use the left and right arrow keys to choose a publication, then Enter or Space to open it.
        On touch screens, swipe horizontally or use the previous and next buttons.
      </p>
      <div
        ref={stageRef}
        className={`publication-stage ${busy ? "is-busy" : ""}`}
        role="region"
        aria-roledescription="bookshelf"
        aria-label={`Project publications. Selected: ${activeProject?.title ?? "None"}.`}
        aria-describedby="publication-instructions"
        aria-busy={busy}
        tabIndex={busy ? -1 : 0}
        onKeyDown={onKeyDown}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setEdgeDirection(0)}
        onPointerDown={(event) => {
          if (busy || event.pointerType === "mouse") return;
          gesture.current = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            dragged: false,
            cancelled: false,
          };
        }}
        onPointerUp={finishGesture}
        onPointerCancel={finishGesture}
        onClickCapture={(event) => {
          if (!suppressClick.current) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClick.current = false;
        }}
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
        <span className="publication-hint-desktop">
          Move towards either edge to browse · Click the front cover to open
        </span>
        <span className="publication-hint-touch">
          Swipe to browse · Tap the front cover to open
        </span>
      </p>
    </section>
  );
}
