import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactButton } from "@/components/contact/ContactButton";
import { useRouteTransition } from "@/components/RouteTransition";

export function ArchiveHeader({ fileLabel, home = false }: { fileLabel: string; home?: boolean }) {
  const transition = useRouteTransition();
  return (
    <header className="archive-site-header flex items-center justify-between gap-3">
      {home ? (
        <span className="archive-home-brand text-sm font-semibold tracking-[0.2em]">JEFF.ARCHIVE</span>
      ) : (
        <Button asChild variant="link" className="archive-back-link h-auto shrink-0 p-0 text-xs font-semibold tracking-[0.16em] text-foreground">
          <Link
            to="/"
            onClick={(event) => {
              if (!transition || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
              event.preventDefault();
              transition.returnToArchive();
            }}
          >
            <ArrowLeft size={16} />
            JEFF.ARCHIVE
          </Link>
        </Button>
      )}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <span className="archive-header-file whitespace-nowrap text-xs text-muted-foreground">{fileLabel}</span>
        <ContactButton />
      </div>
    </header>
  );
}
