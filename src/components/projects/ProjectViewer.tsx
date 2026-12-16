import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ExternalLink, Minus, Square, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectRecord } from "@/lib/projects";
import { ProjectMedia } from "./ProjectMedia";

const MotionOverlay = motion.create(DialogPrimitive.Overlay);
const MotionContent = motion.create(DialogPrimitive.Content);

type ProjectViewerProps = {
  project: ProjectRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onExited: () => void;
  returnFocus: () => void;
};

export function ProjectViewer({ project, open, onOpenChange, onExited, returnFocus }: ProjectViewerProps) {
  const reduce = useReducedMotion();
  const immersive = project?.immersiveGallery === true;
  const videoCount = project?.media.filter((item) => item.kind === "video").length ?? 0;
  const imageCount = project?.media.filter((item) => item.kind === "image").length ?? 0;
  const mediaSummary = [
    videoCount > 0 && `${String(videoCount).padStart(2, "0")} videos`,
    imageCount > 0 && `${String(imageCount).padStart(2, "0")} images`,
  ].filter(Boolean).join(" / ");
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence onExitComplete={onExited}>
        {open && project && (
          <DialogPrimitive.Portal forceMount>
            <MotionOverlay forceMount className="experience-backdrop project-backdrop fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.25 }} />
            <MotionContent
              forceMount
              className="experience-window project-window @container fixed z-50 flex flex-col overflow-hidden rounded-xl border border-border bg-paper outline-none"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 70, scale: 0.93 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 55, scale: 0.95 }}
              transition={reduce ? { duration: 0.1 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onCloseAutoFocus={(event) => { event.preventDefault(); returnFocus(); }}
            >
              <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border px-4 sm:px-6">
                <div className="flex items-center gap-2">
                  <DialogPrimitive.Close asChild><Button variant="ghost" size="icon" aria-label="Close project" title="Close project" className="h-8 w-8 rounded-full bg-experience-close text-foreground hover:bg-experience-close"><X size={14} /></Button></DialogPrimitive.Close>
                  <span className="flex h-3 w-3 items-center justify-center rounded-full bg-mustard" aria-hidden="true"><Minus size={9} /></span>
                  <span className="flex h-3 w-3 items-center justify-center rounded-full bg-experience-sage" aria-hidden="true"><Square size={7} /></span>
                </div>
                {immersive ? (
                  <DialogPrimitive.Title className="sr-only">{project.title}</DialogPrimitive.Title>
                ) : (
                  <>
                    <span className="truncate text-xs text-muted-foreground">FILE 02 / {project.title}</span>
                    <span className="hidden text-xs text-muted-foreground sm:block">JEFF.ARCHIVE</span>
                  </>
                )}
              </div>

              {project.comingSoon ? (
                <>
                  <DialogPrimitive.Title className="sr-only">{project.title}</DialogPrimitive.Title>
                  <DialogPrimitive.Description className="sr-only">This project is coming soon.</DialogPrimitive.Description>
                  <section className="flex min-h-0 flex-1 items-center justify-center bg-paper px-6 py-16" aria-label={`${project.title} coming soon`}>
                    <p className="font-serif text-5xl leading-none sm:text-6xl">Coming Soon.</p>
                  </section>
                </>
              ) : immersive ? (
                <>
                  <DialogPrimitive.Description className="sr-only">Photograph gallery. Select a photograph to enlarge it.</DialogPrimitive.Description>
                  <section className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-paper px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-10" aria-label={`${project.title} photographs`}>
                    <ProjectMedia project={project} />
                  </section>
                </>
              ) : project.collection ? (
                <section className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-paper px-5 py-8 sm:px-10 sm:py-12" aria-label={`${project.title} collection`}>
                  <div className="mx-auto w-full max-w-[860px]">
                    <header className="pb-10 sm:pb-12">
                      <DialogPrimitive.Title className="font-serif text-5xl leading-[1.05] sm:text-6xl">{project.title}</DialogPrimitive.Title>
                      {project.collectionIntroduction && (
                        <DialogPrimitive.Description className="mt-4 max-w-2xl text-base leading-[1.8] text-muted-foreground">
                          {project.collectionIntroduction}
                        </DialogPrimitive.Description>
                      )}
                    </header>
                    <ProjectMedia project={project} />
                  </div>
                </section>
              ) : (
                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain @min-[720px]:grid @min-[720px]:grid-cols-[3fr_2fr] @min-[720px]:overflow-hidden">
                  <section className="bg-experience-neutral p-5 sm:p-8 @min-[720px]:min-h-0 @min-[720px]:overflow-y-auto" aria-label={`${project.title} media`}>
                    <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                      {project.mediaType} / {project.media.every((item) => item.src) ? mediaSummary : "Temporary media"}
                    </p>
                    <ProjectMedia project={project} />
                  </section>
                  <aside className="border-t border-border p-6 sm:p-9 @min-[720px]:min-h-0 @min-[720px]:overflow-y-auto @min-[720px]:border-l @min-[720px]:border-t-0">
                    <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">{project.category}{project.year ? ` / ${project.year}` : ""}</p>
                    <DialogPrimitive.Title className="mt-4 font-serif text-4xl leading-[1.05] sm:text-5xl">{project.title}</DialogPrimitive.Title>
                    {project.profile && (
                      <a
                        href={project.profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground underline-offset-4 transition-colors duration-200 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
                      >
                        {project.profile.handle}
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    )}
                    {project.subtitle && <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">{project.subtitle}</p>}
                    <DialogPrimitive.Description className="mt-6 whitespace-pre-line text-base leading-[1.8] text-muted-foreground">{project.description}</DialogPrimitive.Description>
                    {project.statistics && project.statistics.length > 0 && (
                      <section className="mt-9 border-y border-border py-7" aria-labelledby={`${project.id}-statistics-title`}>
                        <h2 id={`${project.id}-statistics-title`} className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">At a glance</h2>
                        <dl className="mt-5 grid grid-cols-2">
                          {project.statistics.map((statistic, index) => (
                            <div key={statistic.label} className={`flex flex-col ${index > 0 ? "border-l border-border pl-5 sm:pl-7" : "pr-5 sm:pr-7"}`}>
                              <dt className="order-2 mt-3 text-[10px] font-semibold uppercase leading-relaxed tracking-[0.1em] text-muted-foreground">{statistic.label}</dt>
                              <dd className="order-1 font-serif text-4xl leading-none sm:text-5xl">{statistic.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </section>
                    )}
                    <section className="mt-9 border-t border-border pt-7">
                      <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Creative process</h2>
                      <p className="mt-3 whitespace-pre-line text-sm leading-[1.8]">{project.creativeProcess}</p>
                    </section>
                    <section className="mt-8 border-t border-border pt-7">
                      <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">{project.closingHeading ?? (project.skills ? "Creative skills" : project.contributions ? "My contributions" : "Personal contributions")}</h2>
                      {project.skills ? (
                        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Creative skills">
                          {project.skills.map((skill) => <li key={skill} className="rounded-full border border-border bg-experience-neutral px-3 py-1.5 text-xs leading-relaxed">{skill}</li>)}
                        </ul>
                      ) : project.contributions ? (
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-[1.8]">
                          {project.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
                        </ul>
                      ) : (
                        <p className="mt-3 whitespace-pre-line text-sm leading-[1.8]">{project.role}</p>
                      )}
                    </section>
                    {project.temporary && <p className="mt-9 rounded-lg border border-border bg-experience-neutral p-4 text-xs leading-relaxed text-muted-foreground">{project.temporaryNote ?? "Temporary project entry. Artwork, media and written content are placeholders to be replaced later."}</p>}
                    <footer className="mt-10 border-t border-border pt-5 text-[10px] tracking-[0.12em] text-muted-foreground">JEFF.ARCHIVE / PROJECTS</footer>
                  </aside>
                </div>
              )}
            </MotionContent>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}
