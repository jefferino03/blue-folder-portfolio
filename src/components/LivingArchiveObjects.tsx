import type { CSSProperties } from "react";
import { useArchive } from "@/components/ArchiveContext";
import { livingArchiveEntries, type LivingArchiveEntry } from "@/lib/living-archive";
import capcutMark from "@/assets/capcut-mark.png.asset.json";

const motionSettings: Record<LivingArchiveEntry["id"], CSSProperties> = {
  film: {
    "--float-duration": "5.8s",
    "--float-delay": "-1.4s",
    "--object-rotate": "-7deg",
  } as CSSProperties,
  photography: {
    "--float-duration": "6.6s",
    "--float-delay": "-3.1s",
    "--object-rotate": "6deg",
  } as CSSProperties,
  document: {
    "--float-duration": "5.2s",
    "--float-delay": "-2.2s",
    "--object-rotate": "-4deg",
  } as CSSProperties,
  personal: {
    "--float-duration": "6.1s",
    "--float-delay": "-4s",
    "--object-rotate": "-9deg",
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
    <div className={`living-archive-objects ${open ? "is-archive-open" : ""}`} aria-hidden="true">
      {livingArchiveEntries.map((entry) => (
        <div
          key={entry.id}
          className={`living-object living-object-${entry.id}`}
          style={motionSettings[entry.id]}
        >
          <div className="living-object-motion">
            <div className="living-object-artwork">
              <ObjectArtwork entry={entry} />
              <span className="living-object-caption">
                <span className="living-object-title">{entry.title}</span>
                <span className="living-object-meta">{entry.meta}</span>
              </span>
            </div>
          </div>
        </div>
      ))}
      <div className="living-object living-tool living-tool-canva">
        <div className="living-object-motion">
          <span className="living-software-tile living-software-tile-canva living-object-artwork">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <defs>
                <linearGradient id="canva-mark-gradient" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0" stopColor="var(--brand-canva-start)" />
                  <stop offset="1" stopColor="var(--brand-canva-end)" />
                </linearGradient>
              </defs>
              <path fill="url(#canva-mark-gradient)" d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zM6.962 7.68c.754 0 1.337.549 1.405 1.2.069.583-.171 1.097-.822 1.406-.343.171-.48.172-.549.069-.034-.069 0-.137.069-.206.617-.514.617-.926.548-1.508-.034-.378-.308-.618-.583-.618-1.2 0-2.914 2.674-2.674 4.629.103.754.549 1.646 1.509 1.646.308 0 .65-.103.96-.24.5-.264.799-.47 1.097-.8-.073-.885.704-2.046 1.851-2.046.515 0 .926.205.96.583.068.514-.377.582-.514.582s-.378-.034-.378-.17c-.034-.138.309-.07.275-.378-.035-.206-.24-.274-.446-.274-.72 0-1.131.994-1.029 1.611.035.275.172.549.447.549.205 0 .514-.31.617-.755.068-.308.343-.514.583-.514.102 0 .17.034.205.171v.138c-.034.137-.137.548-.102.651 0 .069.034.171.17.171.092 0 .436-.18.777-.459.117-.59.253-1.298.253-1.357.034-.24.137-.48.617-.48.103 0 .171.034.205.171v.138l-.136.617c.445-.583 1.097-.994 1.508-.994.172 0 .309.102.309.274 0 .103 0 .274-.069.446-.137.377-.309.96-.412 1.474 0 .137.035.274.207.274.171 0 .685-.206 1.096-.754l.007-.004c-.002-.068-.007-.134-.007-.202 0-.411.035-.754.104-.994.068-.274.411-.514.617-.514.103 0 .205.069.205.171 0 .035 0 .103-.034.137-.137.446-.24.857-.24 1.269 0 .24.034.582.102.788 0 .034.035.069.07.069.068 0 .548-.445.89-1.028-.308-.206-.48-.549-.48-.96 0-.72.446-1.097.858-1.097.343 0 .617.24.617.72 0 .308-.103.65-.274.96h.102a.77.77 0 0 0 .584-.24.293.293 0 0 1 .134-.117c.335-.425.83-.74 1.41-.74.48 0 .924.205.959.582.068.515-.378.618-.515.618l-.002-.002c-.138 0-.377-.035-.377-.172 0-.137.309-.068.274-.376-.034-.206-.24-.275-.446-.275-.686 0-1.13.891-1.028 1.611.034.275.171.583.445.583.206 0 .515-.308.652-.754.068-.274.343-.514.583-.514.103 0 .17.034.205.171 0 .069 0 .206-.137.652-.17.308-.171.48-.137.617.034.274.171.48.309.583.034.034.068.102.068.102 0 .069-.034.138-.137.138-.034 0-.068 0-.103-.035-.514-.205-.72-.548-.789-.891-.205.24-.445.377-.72.377-.445 0-.89-.411-.96-.926a1.609 1.609 0 0 1 .075-.649c-.203.13-.422.203-.623.203h-.17c-.447.652-.927 1.098-1.27 1.303a.896.896 0 0 1-.377.104c-.068 0-.171-.035-.205-.104-.095-.152-.156-.392-.193-.667-.481.527-1.145.805-1.453.805-.343 0-.548-.206-.582-.55v-.376c.102-.754.377-1.2.377-1.337a.074.074 0 0 0-.069-.07c-.24 0-1.028.824-1.166 1.373l-.103.445c-.068.309-.377.515-.582.515-.103 0-.172-.035-.206-.172v-.137l.046-.233c-.435.31-.87.508-1.075.508-.308 0-.48-.172-.514-.412-.206.274-.445.412-.754.412-.352 0-.696-.24-.862-.593-.244.275-.523.553-.852.764-.48.309-1.028.549-1.68.549-.582 0-1.097-.309-1.371-.583-.412-.377-.651-.96-.686-1.509-.205-1.68.823-3.84 2.4-4.8.378-.205.755-.343 1.132-.343zm9.77 3.291c-.104 0-.172.172-.172.343 0 .274.137.583.309.755a1.74 1.74 0 0 0 .102-.583c0-.343-.137-.515-.24-.515z" />
            </svg>
          </span>
        </div>
      </div>
      <div className="living-object living-tool living-tool-capcut">
        <div className="living-object-motion">
          <span className="living-software-icon living-object-artwork">
            <img src={capcutMark.url} alt="" draggable={false} />
          </span>
        </div>
      </div>
      <div className="living-object living-tool living-tool-premiere">
        <div className="living-object-motion">
          <span className="living-software-tile living-software-tile-premiere living-object-artwork">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="2" width="20" height="20" rx="3" fill="var(--brand-premiere-ink)" />
              <path fill="var(--brand-premiere-bg)" d="M10.15 8.42a2.93 2.93 0 00-1.18-.2 13.9 13.9 0 00-1.09.02v3.36l.39.02h.53c.39 0 .78-.06 1.15-.18.32-.09.6-.28.82-.53.21-.25.31-.59.31-1.03a1.45 1.45 0 00-.93-1.46zM19.75.3H4.25A4.25 4.25 0 000 4.55v14.9c0 2.35 1.9 4.25 4.25 4.25h15.5c2.35 0 4.25-1.9 4.25-4.25V4.55C24 2.2 22.1.3 19.75.3zm-7.09 11.65c-.4.56-.96.98-1.61 1.22-.68.25-1.43.34-2.25.34l-.5-.01-.43-.01v3.21a.12.12 0 01-.11.14H5.82c-.08 0-.12-.04-.12-.13V6.42c0-.07.03-.11.1-.11l.56-.01.76-.02.87-.02.91-.01c.82 0 1.5.1 2.06.31.5.17.96.45 1.34.82.32.32.57.71.73 1.14.15.42.23.85.23 1.3 0 .86-.2 1.57-.6 2.13zm6.82-3.15v1.95c0 .08-.05.11-.16.11a4.35 4.35 0 00-1.92.37c-.19.09-.37.21-.51.37v5.1c0 .1-.04.14-.13.14h-1.97a.14.14 0 01-.16-.12v-5.58l-.01-.75-.02-.78c0-.23-.02-.45-.04-.68a.1.1 0 01.07-.11h1.78c.1 0 .18.07.2.16a3.03 3.03 0 01.13.92c.3-.35.67-.64 1.08-.86a3.1 3.1 0 011.52-.39c.07-.01.13.04.14.11v.04z" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}
