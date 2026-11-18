import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects, type ProjectRecord } from "@/lib/projects";
import { CdCarousel } from "./CdCarousel";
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
    openTimer.current = setTimeout(() => setOpen(true), reduce ? 0 : 280);
  };

  const returnFocus = () => trigger.current?.focus();

  return (
    <main className="projects-page min-h-screen px-6 py-6 sm:px-12 sm:py-8">
      <header className="flex items-center justify-between gap-4">
        <Button asChild variant="link" className="h-auto p-0 text-xs font-semibold tracking-[0.16em] text-foreground"><Link to="/"><ArrowLeft size={16} />JEFF.ARCHIVE</Link></Button>
        <span className="text-xs text-muted-foreground">FILE 02 / PROJECTS</span>
      </header>
      <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0.1 : 0.35 }} className="mx-auto w-full max-w-[1120px] lg:w-[92%]">
        <div className="projects-intro">
          <h1 className="projects-heading font-serif">Projects</h1>
          <p className="mt-3 text-base text-muted-foreground">A collection of things I've made.</p>
        </div>
        <CdCarousel projects={projects} active={active} selectedId={selected?.id} busy={selected !== null} onActiveChange={setActive} onOpen={selectProject} />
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
