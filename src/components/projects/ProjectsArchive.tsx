import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArchiveHeader } from "@/components/ArchiveHeader";
import { projects, type ProjectRecord } from "@/lib/projects";
import { PublicationArchive } from "./PublicationArchive";
import { ProjectViewer } from "./ProjectViewer";

const FEATURED_PROJECT_ID = "school-projects";
const ENTRANCE_HOLD_MS = 180;
const ENTRANCE_TURN_MS = 560;

export function ProjectsArchive() {
  const reduce = useReducedMotion();
  const featuredIndex = Math.max(0, projects.findIndex((project) => project.id === FEATURED_PROJECT_ID));
  const [active, setActive] = useState(-1);
  const [entering, setEntering] = useState(true);
  const [selected, setSelected] = useState<ProjectRecord | null>(null);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Entrance: closed spines, then the featured book turns forward; browsing unlocks afterwards.
  useEffect(() => {
    if (reduce) {
      setActive(featuredIndex);
      setEntering(false);
      return;
    }
    const reveal = setTimeout(() => setActive(featuredIndex), ENTRANCE_HOLD_MS);
    const ready = setTimeout(() => setEntering(false), ENTRANCE_HOLD_MS + ENTRANCE_TURN_MS);
    return () => {
      clearTimeout(reveal);
      clearTimeout(ready);
    };
  }, [featuredIndex, reduce]);

  useEffect(() => () => {
    if (openTimer.current) clearTimeout(openTimer.current);
  }, []);

  const selectProject = (project: ProjectRecord, index: number, element: HTMLButtonElement) => {
    if (selected) return;
    trigger.current = element;
    setActive(index);
    setSelected(project);
    openTimer.current = setTimeout(() => setOpen(true), reduce ? 0 : 480);
  };

  const returnFocus = () => trigger.current?.focus();

  return (
    <main className="projects-page min-h-screen px-6 py-6 sm:px-12 sm:py-8">
      <ArchiveHeader fileLabel="FILE 02 / PROJECTS" />
      <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0.1 : 0.35 }} className="mx-auto w-full max-w-[1120px] lg:w-[92%]">
        <div className="projects-intro text-center">
          <h1 className="projects-heading font-serif">Projects</h1>
          <p className="mt-3 text-base text-muted-foreground">A collection of things I've made.</p>
          <p className="projects-instruction">Hover over a book to explore. Click to open.</p>
        </div>
        <PublicationArchive projects={projects} active={active} selectedId={selected?.id} busy={selected !== null} locked={entering} onActiveChange={setActive} onOpen={selectProject} />
      </motion.div>
      <ProjectViewer
        project={selected}
        open={open}
        onOpenChange={setOpen}
        returnFocus={returnFocus}
        onExited={() => { setSelected(null); setOpen(false); returnFocus(); }}
      />
    </main>
  );
}
