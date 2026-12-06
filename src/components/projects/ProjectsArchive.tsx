import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArchiveHeader } from "@/components/ArchiveHeader";
import { projects, type ProjectRecord } from "@/lib/projects";
import { PublicationArchive } from "./PublicationArchive";
import { ProjectViewer } from "./ProjectViewer";

export function ProjectsArchive() {
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<ProjectRecord | null>(null);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();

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
        <PublicationArchive projects={projects} active={active} selectedId={selected?.id} busy={selected !== null} onActiveChange={setActive} onOpen={selectProject} />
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
