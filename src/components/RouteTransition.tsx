import { createContext, useCallback, useContext, useRef, type ReactNode } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useAnimate, useReducedMotion } from "motion/react";
import { useArchive } from "@/components/ArchiveContext";

type Ctx = { returnToArchive: () => void };
const RouteTransitionContext = createContext<Ctx | null>(null);

/** Wraps routed pages so the outgoing page can ease back into the archive before the homepage settles in. */
export function RouteTransitionProvider({ children }: { children: ReactNode }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const { setOpen } = useArchive();
  const busy = useRef(false);

  const returnToArchive = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setOpen(true);
    const el = scope.current;
    try {
      if (el && !reduce) {
        await animate(el, { scale: 0.95, opacity: 0, y: 8 }, { duration: 0.34, ease: [0.4, 0, 0.2, 1] });
      }
      await navigate({ to: "/" });
      window.scrollTo(0, 0);
      if (el) {
        if (reduce) animate(el, { scale: 1, opacity: 1, y: 0 }, { duration: 0.12 });
        else {
          await animate(el, { scale: 1.015, opacity: 0, y: 0 }, { duration: 0 });
          await animate(el, { scale: 1, opacity: 1 }, { duration: 0.34, ease: [0.22, 1, 0.36, 1] });
        }
      }
    } finally {
      if (el) el.style.transform = "";
      if (el) el.style.opacity = "";
      busy.current = false;
    }
  }, [animate, navigate, reduce, scope, setOpen]);

  return (
    <RouteTransitionContext.Provider value={{ returnToArchive }}>
      <div ref={scope} style={{ transformOrigin: "50% 30vh" }}>{children}</div>
    </RouteTransitionContext.Provider>
  );
}

export function useRouteTransition() {
  return useContext(RouteTransitionContext);
}
