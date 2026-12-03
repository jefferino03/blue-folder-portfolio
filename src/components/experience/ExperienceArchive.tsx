import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useAnimationControls, usePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight, Minus, Square, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArchiveHeader } from "@/components/ArchiveHeader";
import { experiences, type ExperienceRecord } from "@/lib/experience";
import { MediaGallery } from "./Media";
import { folderWindowOrigin, type WindowBounds } from "@/lib/experience-transition";

const MotionContent = motion.create(DialogPrimitive.Content);
const MotionOverlay = motion.create(DialogPrimitive.Overlay);

function ExtractedWindow({ source, children }: { source: HTMLButtonElement | null; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const bounds = useRef<WindowBounds | null>(null);
  const controls = useAnimationControls();
  const reduce = useReducedMotion();
  const [present, safeToRemove] = usePresence();
  const compact = useRef(false);

  useLayoutEffect(() => {
    const window = ref.current;
    if (!window || !source) return;
    bounds.current = window.getBoundingClientRect();
    compact.current = matchMedia("(max-width: 639px)").matches;
    const origin = folderWindowOrigin(source.getBoundingClientRect(), bounds.current);
    controls.set(reduce ? { opacity: 0 } : { ...origin, opacity: 0, borderRadius: 6, boxShadow: "var(--shadow-document-origin)" });
    void controls.start({
      opacity: 1, x: 0, y: 0, scaleX: 1, scaleY: 1,
      borderRadius: 12, boxShadow: "var(--shadow-document)",
      transition: reduce ? { duration: 0.1 } : {
        type: "spring", duration: compact.current ? 0.5 : 0.7, bounce: 0.08, delay: 0.1,
        opacity: { duration: 0.16, delay: 0.1 },
      },
    });
  }, [controls, reduce, source]);

  useEffect(() => {
    if (present) return;
    const origin = source && bounds.current ? folderWindowOrigin(source.getBoundingClientRect(), bounds.current) : { x: 0, y: 0, scaleX: 0.9, scaleY: 0.9 };
    void controls.start(reduce ? { opacity: 0, transition: { duration: 0.1 } } : {
      ...origin, opacity: 0, borderRadius: 6, boxShadow: "var(--shadow-document-origin)",
      transition: {
        duration: compact.current ? 0.35 : 0.5, ease: [0.32, 0, 0.22, 1],
        opacity: { duration: 0.12, delay: compact.current ? 0.23 : 0.38 },
      },
    }).then(() => safeToRemove?.());
  }, [present, controls, reduce, safeToRemove, source]);

  return <MotionContent ref={ref} forceMount className="experience-window fixed z-50 flex flex-col overflow-hidden rounded-xl border border-border bg-paper outline-none" initial={{ opacity: 0 }} animate={controls} onCloseAutoFocus={(event) => event.preventDefault()}>{children}</MotionContent>;
}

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
      {record.introMedia && <div className="mt-10"><MediaGallery media={record.introMedia} /></div>}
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

type FolderDimensions = { width: number; height: number; left: number; tabWidth: number };

function folderPath({ width, height, left, tabWidth }: FolderDimensions) {
  const top = 3;
  const body = 44;
  const bottom = height + body;
  const tabLeft = Math.max(0, Math.min(left, width - 88));
  const tabRight = tabLeft + Math.max(70, Math.min(tabWidth, width - tabLeft - 18));
  return [
    `M 0 ${body}`, `H ${tabLeft}`,
    `C ${tabLeft} ${body - 14} ${tabLeft + 2} ${body - 28} ${tabLeft + 12} ${top + 6}`,
    `C ${tabLeft + 18} ${top + 1} ${tabLeft + 25} ${top} ${tabLeft + 34} ${top}`,
    `H ${tabRight - 26}`,
    `C ${tabRight - 16} ${top} ${tabRight - 9} ${top + 2} ${tabRight - 5} ${top + 9}`,
    `C ${tabRight} ${body - 21} ${tabRight + 3} ${body - 10} ${tabRight + 14} ${body}`,
    `H ${width}`, `V ${bottom - 3}`, `Q ${width} ${bottom} ${width - 3} ${bottom}`,
    `H 3`, `Q 0 ${bottom} 0 ${bottom - 3}`, "Z",
  ].join(" ");
}

function FolderShape({ id, index, dimensions }: { id: string; index: number; dimensions: FolderDimensions }) {
  const path = folderPath(dimensions);
  const grainId = `experience-grain-${id}`;
  const lightId = `experience-light-${id}`;
  return (
    <svg className="experience-folder-shape" viewBox={`0 0 ${dimensions.width} ${dimensions.height + 47}`} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <filter id={grainId} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.64 0.82" numOctaves={3} seed={index * 7 + 11} stitchTiles="stitch" result="grain" />
          <feColorMatrix in="grain" type="saturate" values="0" result="monoGrain" />
          <feComponentTransfer in="monoGrain" result="softGrain"><feFuncA type="linear" slope={0.2} /></feComponentTransfer>
          <feBlend in="SourceGraphic" in2="softGrain" mode="soft-light" result="grainedPaper" />
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.58" numOctaves={2} seed={index * 7 + 18} stitchTiles="stitch" result="fibres" />
          <feColorMatrix in="fibres" type="saturate" values="0" result="monoFibres" />
          <feComponentTransfer in="monoFibres" result="softFibres"><feFuncA type="linear" slope={0.075} /></feComponentTransfer>
          <feBlend in="grainedPaper" in2="softFibres" mode="soft-light" result="fibredPaper" />
          <feComposite in="fibredPaper" in2="SourceGraphic" operator="in" />
        </filter>
        <linearGradient id={lightId} x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="var(--experience-light)" />
          <stop offset="0.52" stopColor="var(--experience-light)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--experience-shade)" />
        </linearGradient>
      </defs>
      <path d={path} transform="translate(0 1.4)" fill="var(--experience-thickness)" />
      <path d={path} fill="var(--folder-color)" filter={`url(#${grainId})`} />
      <path d={path} fill={`url(#${lightId})`} />
      <path d={path} fill="none" stroke="var(--experience-edge)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function ExperienceFolder({ record, index, selected, busy, onSelect }: { record: ExperienceRecord; index: number; selected: boolean; busy: boolean; onSelect: (element: HTMLButtonElement) => void }) {
  const reduce = useReducedMotion();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tabRef = useRef<HTMLSpanElement>(null);
  const [dimensions, setDimensions] = useState<FolderDimensions>({ width: 1000, height: 200, left: [30, 300, 490, 770][index] ?? 30, tabWidth: [190, 100, 175, 120][index] ?? 140 });
  useLayoutEffect(() => {
    const button = buttonRef.current;
    const tab = tabRef.current;
    if (!button || !tab) return;
    let active = true;
    const measure = () => {
      if (!active || !button.clientWidth) return;
      const next = { width: button.clientWidth, height: button.clientHeight, left: tab.offsetLeft, tabWidth: tab.offsetWidth };
      setDimensions((current) => Object.keys(next).every((key) => current[key as keyof FolderDimensions] === next[key as keyof FolderDimensions]) ? current : next);
    };
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(button);
    observer?.observe(tab);
    void document.fonts?.ready.then(measure);
    return () => { active = false; observer?.disconnect(); };
  }, []);
  return (
    <motion.div className={`experience-divider divider-${index + 1} relative ${selected ? "is-retrieved" : ""}`} animate={selected && !reduce ? { y: -14, scale: 1.015 } : { y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 28 }}>
      <motion.button ref={buttonRef} type="button" aria-label={`Open ${record.company}`} aria-disabled={busy} onClick={(event) => onSelect(event.currentTarget)} whileHover={busy || reduce ? {} : { y: -5 }} transition={{ type: "spring", stiffness: 300, damping: 26 }} className="experience-folder relative block w-full cursor-pointer text-left text-experience-ink">
        <FolderShape id={record.id} index={index} dimensions={dimensions} />
        <span ref={tabRef} className="experience-tab absolute flex items-center px-5 text-sm font-semibold">{record.tab}</span>
        <span className="experience-fold" aria-hidden="true" />
        <span className="experience-folder-meta absolute inset-x-0 top-0 flex items-start justify-between gap-4 px-6 pt-7 sm:px-12">
          <span><span className="experience-title-label font-serif text-xl sm:text-2xl">{record.role}</span><span className="mt-1.5 block text-xs sm:text-sm">{record.period}</span></span>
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
  const locked = useRef(false);
  const reduce = useReducedMotion();
  const select = (record: ExperienceRecord, element: HTMLButtonElement) => {
    if (locked.current) return;
    locked.current = true;
    trigger.current = element;
    setSelected(record);
    setOpen(true);
  };
  return (
    <main className="experience-page min-h-screen py-6 sm:py-8">
      <ArchiveHeader fileLabel="FILE 01 / EXPERIENCE" />
      <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="experience-body w-full">
        <div className="experience-intro"><h1 className="experience-heading font-serif">Experience</h1><p className="mt-3 text-base text-muted-foreground">A collection of chapters, people, and work.</p></div>
        <section aria-label="Professional experience folders" className="experience-stack">
          {experiences.map((record, index) => <ExperienceFolder key={record.id} record={record} index={index} selected={selected?.id === record.id} busy={selected !== null} onSelect={(element) => select(record, element)} />)}
        </section>
      </motion.div>
      <DialogPrimitive.Root open={selected !== null} onOpenChange={(next) => { if (!next) setOpen(false); }}>
        <AnimatePresence onExitComplete={() => { setSelected(null); locked.current = false; trigger.current?.focus({ preventScroll: true }); }}>
          {open && selected && <DialogPrimitive.Portal forceMount>
            <MotionOverlay forceMount className="experience-backdrop fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.25 }} />
            <ExtractedWindow source={trigger.current}>
              <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border px-4 sm:px-6">
                <div className="flex items-center gap-2"><DialogPrimitive.Close asChild><Button variant="ghost" size="icon" aria-label="Close document" title="Close document" className="h-8 w-8 rounded-full bg-experience-close text-foreground hover:bg-experience-close"><X size={14} /></Button></DialogPrimitive.Close><span className="flex h-3 w-3 items-center justify-center rounded-full bg-mustard" aria-hidden="true"><Minus size={9} /></span><span className="flex h-3 w-3 items-center justify-center rounded-full bg-experience-sage" aria-hidden="true"><Square size={7} /></span></div>
                <span className="truncate text-xs text-muted-foreground">{selected.tab} / Professional record</span>
                <FileMark />
              </div>
              <div className="min-h-0 overflow-y-auto overscroll-contain"><ExperienceDocument record={selected} /></div>
            </ExtractedWindow>
          </DialogPrimitive.Portal>}
        </AnimatePresence>
      </DialogPrimitive.Root>
    </main>
  );
}

function FileMark() { return <span className="hidden text-xs text-muted-foreground sm:block">JEFF.ARCHIVE</span>; }