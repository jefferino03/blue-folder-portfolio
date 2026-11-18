import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowUpRight, Minus, Square, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { experiences, type ExperienceRecord } from "@/lib/experience";
import { MediaGallery } from "./Media";

const MotionContent = motion.create(DialogPrimitive.Content);
const MotionOverlay = motion.create(DialogPrimitive.Overlay);

function AchievementStatistic({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  return <div><p className="font-serif text-6xl sm:text-7xl">{value}{suffix}</p><p className="mt-3 max-w-64 text-sm leading-relaxed text-muted-foreground">{label}</p></div>;
}

function ExperienceDocument({ record }: { record: ExperienceRecord }) {
  return (
    <article className="mx-auto max-w-4xl px-6 py-10 sm:px-14 sm:py-14">
      <p className="mb-5 text-xs uppercase tracking-[0.15em] text-muted-foreground">Professional record / {record.period}</p>
      <DialogPrimitive.Title className="font-serif text-4xl leading-tight sm:text-6xl">{record.company}</DialogPrimitive.Title>
      <DialogPrimitive.Description className="mt-5 text-base text-muted-foreground">{record.role} <span className="mx-2" aria-hidden="true">·</span> {record.period}</DialogPrimitive.Description>
      {record.upcoming && <span className="mt-7 inline-block rounded-md border border-border bg-experience-neutral px-3 py-1.5 text-xs font-semibold">Coming Soon</span>}
      <p className="mt-8 max-w-3xl text-base leading-[1.85] sm:text-lg">{record.overview}</p>
      {record.achievements && <section className="mt-12 border-y border-border py-9" aria-label="Key Achievements"><h2 className="mb-7 text-xs uppercase tracking-[0.15em] text-muted-foreground">Key Achievements</h2><div className="grid gap-9 sm:grid-cols-2">{record.achievements.map((achievement) => <AchievementStatistic key={achievement.value} {...achievement} />)}</div></section>}
      {record.sections.map((section) => (
        <section key={section.title} className="mt-12 border-t border-border pt-10">
          {section.category && <p className="mb-3 text-xs uppercase tracking-[0.12em] text-muted-foreground">{section.category}</p>}
          <h2 className="mb-6 font-serif text-3xl leading-snug sm:text-4xl">{section.title}</h2>
          {section.category && section.media && <MediaGallery media={section.media} />}
          {section.paragraphs?.map((paragraph) => <p key={paragraph} className="mt-5 text-base leading-[1.85]">{paragraph}</p>)}
          {section.bullets && <div className="mt-6">{section.category && <h3 className="mb-3 text-sm font-semibold">My contributions</h3>}<ul className="list-disc space-y-3 pl-5 text-base leading-relaxed marker:text-muted-foreground">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div>}
          {!section.category && section.media && <div className="mt-7"><MediaGallery media={section.media} /></div>}
        </section>
      ))}
      <footer className="mt-14 border-t border-border pt-6 text-xs text-muted-foreground">JEFF.ARCHIVE / {record.company}</footer>
    </article>
  );
}

function ExperienceFolder({ record, index, selected, busy, onSelect }: { record: ExperienceRecord; index: number; selected: boolean; busy: boolean; onSelect: (element: HTMLButtonElement) => void }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={`experience-divider divider-${index + 1} relative ${selected ? "is-retrieved" : ""}`} animate={selected && !reduce ? { y: -14, scale: 1.015 } : { y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 28 }}>
      <motion.button type="button" aria-label={`Open ${record.company}`} aria-disabled={busy} onClick={(event) => onSelect(event.currentTarget)} whileHover={busy || reduce ? {} : { y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 26 }} className={`experience-folder relative block w-full cursor-pointer text-left text-foreground ${record.color} paper-texture`}>
        <span className={`experience-tab absolute flex items-center rounded-t-[14px] px-5 text-sm font-semibold ${record.color} paper-texture`}>{record.tab}</span>
        <span className="experience-fold" aria-hidden="true" />
        <span className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 px-6 pt-6 sm:px-9">
          <span><span className="block font-serif text-xl sm:text-2xl">{record.role}</span><span className="mt-1.5 block text-xs sm:text-sm">{record.period}</span></span>
          <span className="flex items-center gap-3 pt-1"><span className="text-xs opacity-60">0{index + 1}</span><ArrowUpRight size={18} strokeWidth={1.4} aria-hidden="true" /></span>
        </span>
      </motion.button>
    </motion.div>
  );
}

export function ExperienceArchive() {
  const [selected, setSelected] = useState<ExperienceRecord | null>(null);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const reduce = useReducedMotion();
  const select = (record: ExperienceRecord, element: HTMLButtonElement) => {
    if (selected) return;
    trigger.current = element;
    setSelected(record);
    setOpen(true);
  };
  return (
    <main className="min-h-screen px-6 py-6 sm:px-12 sm:py-8">
      <header className="flex items-center justify-between gap-4">
        <Button asChild variant="link" className="h-auto p-0 text-foreground text-xs font-semibold tracking-[0.16em]"><Link to="/"><ArrowLeft size={16} />JEFF.ARCHIVE</Link></Button>
        <span className="text-xs text-muted-foreground">FILE 01 / EXPERIENCE</span>
      </header>
      <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="mx-auto w-full max-w-[1120px] lg:w-[80%]">
        <div className="experience-intro"><h1 className="experience-heading font-serif">Experience</h1><p className="mt-3 text-base text-muted-foreground">A collection of chapters, people, and work.</p></div>
        <section aria-label="Professional experience folders" className="experience-stack">
          {experiences.map((record, index) => <ExperienceFolder key={record.id} record={record} index={index} selected={open && selected?.id === record.id} busy={selected !== null} onSelect={(element) => select(record, element)} />)}
        </section>
      </motion.div>
      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        <AnimatePresence onExitComplete={() => { setSelected(null); trigger.current?.focus(); }}>
          {open && selected && <DialogPrimitive.Portal forceMount>
            <MotionOverlay forceMount className="experience-backdrop fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.25 }} />
            <MotionContent forceMount className="experience-window fixed z-50 flex flex-col overflow-hidden rounded-xl border border-border bg-paper outline-none" initial={reduce ? { opacity: 0 } : { opacity: 0, y: 90, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: 75, scale: 0.93 }} transition={reduce ? { duration: 0.1 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 }} onCloseAutoFocus={(event) => { event.preventDefault(); trigger.current?.focus(); }}>
              <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border px-4 sm:px-6">
                <div className="flex items-center gap-2"><DialogPrimitive.Close asChild><Button variant="ghost" size="icon" aria-label="Close document" title="Close document" className="h-8 w-8 rounded-full bg-experience-close text-foreground hover:bg-experience-close"><X size={14} /></Button></DialogPrimitive.Close><span className="flex h-3 w-3 items-center justify-center rounded-full bg-mustard" aria-hidden="true"><Minus size={9} /></span><span className="flex h-3 w-3 items-center justify-center rounded-full bg-experience-sage" aria-hidden="true"><Square size={7} /></span></div>
                <span className="truncate text-xs text-muted-foreground">{selected.tab} / Professional record</span>
                <FileMark />
              </div>
              <div className="min-h-0 overflow-y-auto overscroll-contain"><ExperienceDocument record={selected} /></div>
            </MotionContent>
          </DialogPrimitive.Portal>}
        </AnimatePresence>
      </DialogPrimitive.Root>
    </main>
  );
}

function FileMark() { return <span className="hidden text-xs text-muted-foreground sm:block">JEFF.ARCHIVE</span>; }