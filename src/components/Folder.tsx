import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, type MotionStyle } from "motion/react";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { sections } from "@/lib/sections";
import { Button } from "@/components/ui/button";
import { useContact } from "@/components/contact/ContactContext";
import { useArchive } from "@/components/ArchiveContext";

const MotionButton = motion.create(Button);

type ArchiveSection = (typeof sections)[number];

function ArchiveFileSurface({ section, selected, moving, reduce }: { section: ArchiveSection; selected: boolean; moving: boolean; reduce: boolean }) {
  return (
    <motion.div animate={{ y: selected && !moving && !reduce ? -5 : 0 }} transition={{ type: "spring", stiffness: 260, damping: 26 }} className={`archive-file-surface relative h-full w-full ${selected && !moving ? "is-selected" : ""}`}>
      <div className={`absolute left-[8%] -top-[10%] h-[16%] w-[42%] rounded-t-[16px] ${section.color} archive-cardstock paper-edge`} />
      <div className={`archive-file-body absolute inset-0 rounded-[22px] ${section.color} archive-cardstock paper-edge`} />
      <span className="archive-file-label absolute rounded-md bg-paper px-2 py-1 font-serif text-foreground shadow-small">
        {section.label}
      </span>
    </motion.div>
  );
}

export function ArchiveFolder() {
  const { open, setOpen } = useArchive();
  const [moving, setMoving] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const locked = useRef(false);
  const reduce = useReducedMotion();
  const { openContact } = useContact();
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 15 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || open || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };
  const toggle = () => {
    if (locked.current) return;
    locked.current = true;
    setMoving(true);
    setSelected(null);
    setOpen(!open);
    reset();
    timer.current = setTimeout(() => {
      locked.current = false;
      setMoving(false);
    }, reduce ? 100 : 950);
  };

  return (
    <div ref={ref} className={`archive-composition relative mx-auto w-full max-w-[560px] [perspective:1400px] ${open ? "is-open" : ""}`} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative aspect-[4/3]">
        {/* back panel */}
        <div className="archive-back-panel absolute inset-0 top-[6%] rounded-[28px] bg-folder-dark archive-cardstock paper-edge shadow-folder" />
        <div className="archive-back-tab absolute left-[6%] top-0 h-[14%] w-[38%] rounded-t-[22px] bg-folder-dark archive-cardstock paper-edge" />

        {/* inner folders */}
        <div className="absolute inset-0">
          {sections.map((s, i) => (
            <motion.div
              key={s.slug}
              className={`archive-file archive-file-${s.slug} absolute left-[27%] top-[12%] h-[60%] w-[46%]`}
              initial={false}
              animate={open
                ? { y: "var(--archive-file-active-y)", x: "calc(var(--archive-file-active-x) * var(--archive-file-active-spread))", rotate: reduce ? 0 : "var(--archive-file-active-rotate)", scale: 1, opacity: 1 }
                : { y: "20%", x: "0%", rotate: 0, scale: 0.94, opacity: 0 }}
              transition={reduce ? { duration: 0.1 } : { type: "spring", stiffness: 180, damping: 25, delay: open ? 0.12 + i * 0.065 : (3 - i) * 0.045 }}
              style={{
                zIndex: 10 + i,
                pointerEvents: open ? "auto" : "none",
                "--archive-file-x": `${s.x * 1.65}%`,
                "--archive-file-y": `${s.y * 0.55}%`,
                "--archive-file-rotate": `${s.rotate}deg`,
              } as MotionStyle}
            >
              {s.slug === "contact" ? (
                <button
                  type="button"
                  aria-label="Open contact information"
                  aria-haspopup="dialog"
                  tabIndex={open ? 0 : -1}
                  aria-hidden={!open}
                  onClick={(event) => openContact(event.currentTarget)}
                  onPointerEnter={() => { if (!moving) setSelected(s.slug); }}
                  onPointerLeave={() => setSelected(null)}
                  onFocus={() => { if (!moving) setSelected(s.slug); }}
                  onBlur={() => setSelected(null)}
                  className="group relative block h-full w-full cursor-pointer rounded-[22px] text-left outline-none focus-visible:ring-4 focus-visible:ring-ring"
                >
                  <ArchiveFileSurface section={s} selected={selected === s.slug} moving={moving} reduce={reduce ?? false} />
                </button>
              ) : (
                <Link
                  to="/$section"
                  params={{ section: s.slug }}
                  tabIndex={open ? 0 : -1}
                  aria-hidden={!open}
                  onPointerEnter={() => { if (!moving) setSelected(s.slug); }}
                  onPointerLeave={() => setSelected(null)}
                  onFocus={() => { if (!moving) setSelected(s.slug); }}
                  onBlur={() => setSelected(null)}
                  className="group relative block h-full w-full rounded-[22px] outline-none focus-visible:ring-4 focus-visible:ring-ring"
                >
                  <ArchiveFileSurface section={s} selected={selected === s.slug} moving={moving} reduce={reduce ?? false} />
                </Link>
              )}
            </motion.div>
          ))}
        </div>

        {/* front flap */}
        <MotionButton
          variant="ghost"
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-label={open ? "Close archive" : "Open my archive"}
          aria-disabled={moving}
          className="archive-front-flap absolute inset-x-0 bottom-0 top-[16%] z-30 h-auto origin-bottom rounded-[28px] bg-folder hover:bg-folder archive-cardstock paper-edge shadow-folder outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          initial={false}
          animate={open ? { rotateX: reduce ? 0 : -30, y: "7%", scaleY: 0.72 } : { rotateX: 0, y: "0%", scaleY: 1 }}
          whileHover={open || moving || reduce ? {} : { y: -4 }}
          whileTap={reduce || moving ? {} : { scale: 0.99 }}
          transition={reduce ? { duration: 0.1 } : { type: "spring", stiffness: 160, damping: 24, delay: open ? 0 : 0.16 }}
        >
          <span className="pointer-events-none absolute inset-x-[5%] top-[6%] h-px bg-paper/30" />
          <span className="absolute bottom-[12%] right-[7%] flex -rotate-2 items-center gap-2 rounded-lg bg-paper px-4 py-2 text-sm font-semibold tracking-wide text-foreground shadow-small sm:text-base">
            <span className="h-2 w-2 rounded-full bg-kraft" />
            {open ? "Close archive" : "Open my archive"}
          </span>
          <span className="absolute left-[7%] top-[12%] font-serif text-lg italic text-primary-foreground/80 sm:text-xl">No. 001</span>
        </MotionButton>
      </motion.div>
    </div>
  );
}
