import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { sections } from "@/lib/sections";

export function ArchiveFolder() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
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

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[560px] [perspective:1400px]" onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="relative aspect-[4/3]">
        {/* back panel */}
        <div className="absolute inset-0 top-[6%] rounded-[28px] bg-folder-dark paper-texture shadow-folder" />
        <div className="absolute left-[6%] top-0 h-[14%] w-[38%] rounded-t-[22px] bg-folder-dark paper-texture" />

        {/* inner folders */}
        <div className="absolute inset-x-[6%] top-[2%] bottom-[18%]">
          {sections.map((s, i) => (
            <motion.div
              key={s.slug}
              className="absolute inset-x-[4%] top-[10%] h-[70%]"
              initial={false}
              animate={open
                ? { y: `${-58 + s.y}%`, x: `${s.x * 4.4}%`, rotate: s.rotate, scale: 0.62, opacity: 1 }
                : { y: "10%", x: "0%", rotate: 0, scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 160, damping: 18, delay: open ? 0.15 + i * 0.07 : 0 }}
              style={{ zIndex: open ? 10 + i : 1 }}
            >
              <Link
                to="/$section"
                params={{ section: s.slug }}
                tabIndex={open ? 0 : -1}
                aria-hidden={!open}
                className="group relative block h-full w-full rounded-[22px] outline-none focus-visible:ring-4 focus-visible:ring-ring"
              >
                <motion.div whileHover={{ y: -14, rotate: 0 }} whileFocus={{ y: -14 }} className="relative h-full w-full">
                  <div className={`absolute left-[8%] -top-[10%] h-[16%] w-[36%] rounded-t-[16px] ${s.color} paper-texture`} />
                  <div className={`absolute inset-0 rounded-[22px] ${s.color} paper-texture shadow-small`} />
                  <span className="absolute bottom-[14%] left-[8%] rounded-md bg-paper px-3 py-1.5 font-serif text-2xl text-foreground shadow-small sm:text-3xl">
                    {s.label}
                  </span>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* front flap */}
        <motion.button
          type="button"
          onClick={() => { setOpen((o) => !o); reset(); }}
          aria-expanded={open}
          aria-label={open ? "Close archive" : "Open my archive"}
          className="absolute inset-x-0 bottom-0 top-[16%] z-30 origin-bottom rounded-[28px] bg-folder paper-texture shadow-folder outline-none focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          initial={false}
          animate={open ? { rotateX: -38, y: "34%", scaleY: 0.72 } : { rotateX: 0, y: "0%", scaleY: 1 }}
          whileHover={open ? undefined : { y: -6 }}
          whileTap={{ scale: 0.985 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
        >
          <span className="pointer-events-none absolute inset-x-[5%] top-[6%] h-px bg-paper/30" />
          <span className="absolute bottom-[12%] right-[7%] flex -rotate-2 items-center gap-2 rounded-lg bg-paper px-4 py-2 text-sm font-semibold tracking-wide text-foreground shadow-small sm:text-base">
            <span className="h-2 w-2 rounded-full bg-kraft" />
            {open ? "Close archive" : "Open my archive"}
          </span>
          <span className="absolute left-[7%] top-[12%] font-serif text-lg italic text-primary-foreground/80 sm:text-xl">No. 001</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
