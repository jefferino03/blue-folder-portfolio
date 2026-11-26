import type { CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { MousePointer2 } from "lucide-react";
import { useArchive } from "@/components/ArchiveContext";
import { livingArchiveEntries, type LivingArchiveEntry } from "@/lib/living-archive";

const motionSettings: Record<LivingArchiveEntry["id"], CSSProperties> = {
  film: {
    "--float-duration": "5.8s",
    "--float-delay": "-1.4s",
    "--object-rotate": "-3deg",
  } as CSSProperties,
  photography: {
    "--float-duration": "6.6s",
    "--float-delay": "-3.1s",
    "--object-rotate": "2deg",
  } as CSSProperties,
  document: {
    "--float-duration": "5.2s",
    "--float-delay": "-2.2s",
    "--object-rotate": "-2deg",
  } as CSSProperties,
  personal: {
    "--float-duration": "6.1s",
    "--float-delay": "-4s",
    "--object-rotate": "2.5deg",
  } as CSSProperties,
};

function ObjectArtwork({ entry }: { entry: LivingArchiveEntry }) {
  if (entry.kind === "photograph") {
    return (
      <span className="living-photo-print">
        {entry.image ? (
          <img src={entry.image.src} alt={entry.image.alt} draggable={false} />
        ) : (
          <span className="living-photo-placeholder">Photo Coming Soon</span>
        )}
      </span>
    );
  }

  if (entry.kind === "document") {
    return (
      <span className="living-document" aria-hidden="true">
        <span className="living-document-index">02.04</span>
        <span className="living-document-rule" />
        <span className="living-document-selection">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="living-document-lines" />
      </span>
    );
  }

  return (
    <span className={`living-mini-folder living-mini-folder-${entry.id}`} aria-hidden="true">
      <span className="living-mini-folder-back" />
      <span className="living-mini-folder-tab" />
      <span className="living-mini-folder-front" />
      <span className="living-mini-folder-mark">{entry.id === "film" ? "16:9" : "ME"}</span>
    </span>
  );
}

export function LivingArchiveObjects() {
  const { open } = useArchive();

  return (
    <div className={`living-archive-objects ${open ? "is-archive-open" : ""}`} aria-hidden={open}>
      {livingArchiveEntries.map((entry) => (
        <div
          key={entry.id}
          className={`living-object living-object-${entry.id}`}
          style={motionSettings[entry.id]}
        >
          <div className="living-object-motion">
            <Link
              to={entry.to}
              tabIndex={open ? -1 : 0}
              aria-label={`Open ${entry.title} archive`}
              className="living-object-link"
            >
              <ObjectArtwork entry={entry} />
              <span className="living-object-caption">
                <span className="living-object-title">{entry.title}</span>
                <span className="living-object-meta">{entry.meta}</span>
              </span>
              <MousePointer2
                className="living-object-cursor"
                size={17}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
