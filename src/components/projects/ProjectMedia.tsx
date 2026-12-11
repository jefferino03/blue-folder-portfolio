import { useRef, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Camera, Image as ImageIcon, Play, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ProjectMedia as ProjectMediaItem, ProjectRecord } from "@/lib/projects";

const MotionOverlay = motion.create(DialogPrimitive.Overlay);
const MotionContent = motion.create(DialogPrimitive.Content);

const orientationClass = {
  landscape: "aspect-[4/3]",
  portrait: "aspect-[3/4]",
  square: "aspect-square",
};

function frameClass(media: ProjectMediaItem, constrained: boolean) {
  if (media.kind === "video") {
    return media.orientation === "portrait" ? "mx-auto w-full max-w-[330px] aspect-[9/16]" : "aspect-video";
  }
  if (constrained && media.orientation === "portrait") return "mx-auto w-full max-w-[330px] aspect-[3/4]";
  return orientationClass[media.orientation];
}

function VideoPlaceholder({ media, featured = false }: { media: ProjectMediaItem; featured?: boolean }) {
  const width = featured ? "max-w-[min(100%,calc(70svh*9/16))]" : "max-w-[330px]";
  return (
    <figure className="min-w-0">
      <div className={`project-media-frame mx-auto w-full overflow-hidden border border-border bg-paper ${media.orientation === "portrait" ? `${width} aspect-[9/16]` : "aspect-video"}`}>
        {media.src ? (
          <video src={media.src} poster={media.poster} controls playsInline preload="metadata" className="h-full w-full object-contain" aria-label={media.label} />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-5 p-8 text-center text-muted-foreground">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-border bg-experience-neutral"><Play size={26} strokeWidth={1.25} aria-hidden="true" /></span>
            <span className="max-w-64 text-sm leading-relaxed">{media.label}</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em]">Temporary media placeholder</span>
          </div>
        )}
      </div>
      {media.caption && <figcaption className={`mx-auto mt-3 ${width} text-xs leading-relaxed text-muted-foreground`}>{media.caption}</figcaption>}
      {media.performanceMetrics && media.performanceMetrics.length > 0 && (
        <dl className="mx-auto mt-4 grid max-w-[330px] grid-cols-2 gap-2" aria-label={`${media.label} performance metrics`}>
          {media.performanceMetrics.map((metric) => (
            <div key={metric.label} className="rounded-md bg-experience-neutral p-3">
              <dt className="text-[9px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">{metric.label}</dt>
              <dd className="mt-1 text-sm font-semibold">{metric.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </figure>
  );
}

function GalleryImage({ media, large = false }: { media: ProjectMediaItem; large?: boolean }) {
  if (media.src) return <img src={media.src} alt={media.caption || media.label} className={large ? "h-full w-full object-contain" : "h-full w-full object-cover"} loading={large ? "eager" : "lazy"} />;
  return (
    <div className={`flex h-full flex-col items-center justify-center gap-4 bg-experience-neutral p-6 text-center text-muted-foreground ${large ? "min-h-64" : ""}`}>
      {large ? <Camera size={42} strokeWidth={1.1} aria-hidden="true" /> : <ImageIcon size={28} strokeWidth={1.15} aria-hidden="true" />}
      <span className={`max-w-72 leading-relaxed ${large ? "text-base" : "text-xs"}`}>{media.label}</span>
      <span className="text-[9px] font-semibold uppercase tracking-[0.14em]">{media.orientation} / Replaceable placeholder</span>
    </div>
  );
}

function ImageCard({ media, constrained, onOpen }: { media: ProjectMediaItem; constrained: boolean; onOpen: (element: HTMLButtonElement) => void }) {
  return (
    <figure className="min-w-0">
      <button
        type="button"
        aria-label={`View larger: ${media.label}`}
        onClick={(event) => onOpen(event.currentTarget)}
        className={`project-media-frame group relative block w-full overflow-hidden border border-border bg-paper text-left outline-none focus-visible:ring-4 focus-visible:ring-ring ${frameClass(media, constrained)}`}
      >
        <GalleryImage media={media} />
        <span className="absolute bottom-3 right-3 rounded-md bg-paper px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-foreground opacity-0 shadow-small transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">View larger</span>
      </button>
      {media.caption && <figcaption className={`mt-2.5 text-xs leading-relaxed text-muted-foreground ${constrained && media.orientation === "portrait" ? "mx-auto max-w-[330px]" : ""}`}>{media.caption}</figcaption>}
    </figure>
  );
}

function PhotoPrint({ media, onOpen }: { media: ProjectMediaItem; onOpen: (element: HTMLButtonElement) => void }) {
  return (
    <button
      type="button"
      aria-label={`View larger: ${media.label}`}
      onClick={(event) => onOpen(event.currentTarget)}
      className="project-media-frame photo-print group block w-full overflow-hidden bg-experience-neutral outline-none focus-visible:ring-4 focus-visible:ring-ring"
    >
      {media.src
        ? <img src={media.src} alt={media.label} loading="lazy" className="block h-auto w-full" />
        : <div className={`w-full ${orientationClass[media.orientation]}`} aria-hidden="true" />}
    </button>
  );
}

export function ProjectMedia({ project }: { project: ProjectRecord }) {
  const images = project.media.filter((item) => item.kind === "image");
  const videos = project.media.filter((item) => item.kind === "video");
  const immersive = project.immersiveGallery === true;
  const [photoOpen, setPhotoOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const photoTrigger = useRef<HTMLButtonElement | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reduce = useReducedMotion();
  const current = photoIndex === null ? null : images[photoIndex];

  const move = (direction: number) => {
    setPhotoIndex((index) => index === null ? null : (index + direction + images.length) % images.length);
  };

  const openPhoto = (media: ProjectMediaItem, element: HTMLButtonElement) => {
    photoTrigger.current = element;
    setPhotoIndex(images.indexOf(media));
    setPhotoOpen(true);
  };

  const lightbox = (
    <DialogPrimitive.Root open={photoOpen} onOpenChange={(open) => { if (!open) setPhotoOpen(false); }}>
      <AnimatePresence onExitComplete={() => { setPhotoIndex(null); photoTrigger.current?.focus(); }}>
        {photoOpen && current && (
          <DialogPrimitive.Portal forceMount>
            <MotionOverlay forceMount className={`fixed inset-0 z-[70] ${immersive ? "photo-viewer-backdrop" : "experience-backdrop"}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0.1 : 0.2 }} />
            <MotionContent
              forceMount
              className={`fixed z-[80] m-auto flex flex-col overflow-hidden outline-none ${immersive ? "photo-viewer" : "project-lightbox rounded-xl border border-border bg-paper"}`}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: reduce ? 0.1 : 0.25 }}
              onCloseAutoFocus={(event) => { event.preventDefault(); photoTrigger.current?.focus(); }}
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
                if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
              }}
              onTouchStart={immersive ? (event) => {
                const touch = event.changedTouches[0];
                if (touch) touchStart.current = { x: touch.clientX, y: touch.clientY };
              } : undefined}
              onTouchEnd={immersive ? (event) => {
                const start = touchStart.current;
                const end = event.changedTouches[0];
                touchStart.current = null;
                if (!start || !end) return;
                const dx = end.clientX - start.x;
                const dy = end.clientY - start.y;
                if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
              } : undefined}
            >
              {immersive ? (
                <>
                  <DialogPrimitive.Title className="sr-only">{`${project.title} photograph ${(photoIndex ?? 0) + 1} of ${images.length}`}</DialogPrimitive.Title>
                  <DialogPrimitive.Description className="sr-only">Enlarged photograph. Use the left and right arrow keys to move between photographs, or press Escape to close.</DialogPrimitive.Description>
                  <div className="project-media-frame relative min-h-0 flex-1 overflow-hidden">
                    {current.src
                      ? <img src={current.src} alt={current.label} className="h-full w-full object-contain" />
                      : <div className="h-full w-full" aria-hidden="true" />}
                    <DialogPrimitive.Close asChild>
                      <button type="button" aria-label="Close enlarged image" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-photo-viewer-ink/10 text-photo-viewer-ink transition-colors hover:bg-photo-viewer-ink/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-photo-viewer-ink"><X size={18} /></button>
                    </DialogPrimitive.Close>
                    <button type="button" aria-label="Previous photograph" onClick={() => move(-1)} className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-photo-viewer-ink/10 text-photo-viewer-ink transition-colors hover:bg-photo-viewer-ink/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-photo-viewer-ink"><ArrowLeft size={18} /></button>
                    <button type="button" aria-label="Next photograph" onClick={() => move(1)} className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-photo-viewer-ink/10 text-photo-viewer-ink transition-colors hover:bg-photo-viewer-ink/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-photo-viewer-ink"><ArrowRight size={18} /></button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border px-4 sm:px-5">
                    <div className="min-w-0">
                      <DialogPrimitive.Title className="truncate font-serif text-lg">{project.title} — {String((photoIndex ?? 0) + 1).padStart(2, "0")}</DialogPrimitive.Title>
                      <DialogPrimitive.Description className="sr-only">Enlarged photograph. Use the left and right arrow keys to navigate.</DialogPrimitive.Description>
                    </div>
                    <DialogPrimitive.Close asChild><Button variant="ghost" size="icon" aria-label="Close enlarged image" className="shrink-0 rounded-full"><X size={18} /></Button></DialogPrimitive.Close>
                  </div>
                  <div className="project-media-frame min-h-0 flex-1 overflow-hidden bg-experience-neutral p-3 sm:p-6">
                    <GalleryImage media={current} large />
                  </div>
                  <div className="flex shrink-0 flex-col gap-4 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold tracking-[0.12em]">{String((photoIndex ?? 0) + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</p>
                      {current.caption && <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{current.caption}</p>}
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button type="button" variant="outline" onClick={() => move(-1)} aria-label="Previous photograph"><ArrowLeft size={16} />Previous</Button>
                      <Button type="button" variant="outline" onClick={() => move(1)} aria-label="Next photograph">Next<ArrowRight size={16} /></Button>
                    </div>
                  </div>
                </>
              )}
            </MotionContent>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );

  if (immersive) {
    return (
      <>
        <div className="photo-masonry" aria-label={`${project.title} photographs`}>
          {images.map((item) => <PhotoPrint key={item.id} media={item} onOpen={(element) => openPhoto(item, element)} />)}
        </div>
        {images.length > 0 && lightbox}
      </>
    );
  }

  if (project.collection) {
    return (
      <>
        <div className="flex flex-col">
          {project.collection.map((entry, index) => (
            <article key={entry.id} className="mt-12 border-t border-border pt-10 first:mt-0 first:border-t-0 first:pt-0" aria-labelledby={`${entry.id}-title`}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                {String(index + 1).padStart(2, "0")}{entry.course ? ` / ${entry.course}` : ""}{entry.year ? ` / ${entry.year}` : ""}
              </p>
              <h3 id={`${entry.id}-title`} className="mt-3 font-serif text-3xl leading-[1.15] sm:text-4xl">{entry.title}</h3>
              <p className="mt-5 whitespace-pre-line text-base leading-[1.85] text-muted-foreground">{entry.description}</p>
              {entry.contributions.length > 0 && (
                <p className="mt-5 text-xs font-semibold leading-relaxed tracking-[0.04em] text-muted-foreground" aria-label={`${entry.title} contributions`}>
                  {entry.contributions.join(" · ")}
                </p>
              )}
              <div className="mt-7 grid items-start gap-6 sm:grid-cols-2" aria-label={`${entry.title} media`}>
                {entry.media.map((item) => item.kind === "video"
                  ? <div key={item.id} className={item.orientation === "landscape" ? "sm:col-span-2" : ""}><VideoPlaceholder media={item} /></div>
                  : <ImageCard key={item.id} media={item} constrained onOpen={(element) => openPhoto(item, element)} />)}
              </div>
              {entry.links && entry.links.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-4 text-sm">
                  {entry.links.map((link) => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{link.label}</a></li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
        {images.length > 0 && lightbox}
      </>
    );
  }

  if (project.mediaType !== "Image gallery") {
    if (videos.length === 1 && images.length === 0) {
      return <div className="flex min-h-full items-center py-4">{videos.map((item) => <VideoPlaceholder key={item.id} media={item} />)}</div>;
    }
    if (videos.length > 0 && images.length > 0) {
      return (
        <>
          <div className="flex min-h-full flex-col justify-center gap-9 py-4">
            <div className={videos.length === 1 ? (project.featuredVideo ? "mx-auto w-full" : "mx-auto w-full max-w-[330px]") : "grid items-start gap-6 sm:grid-cols-2 xl:grid-cols-3"} aria-label={`${project.title} videos`}>
              {videos.map((item) => <VideoPlaceholder key={item.id} media={item} featured={project.featuredVideo === true && videos.length === 1} />)}
            </div>
            <div className="mx-auto grid w-full max-w-[560px] grid-cols-2 gap-5" aria-label={`${project.title} photograph grid`}>
              {images.map((item) => <ImageCard key={item.id} media={item} constrained={false} onOpen={(element) => openPhoto(item, element)} />)}
            </div>
          </div>
          {lightbox}
        </>
      );
    }
    return (
      <>
        <div className={project.videoColumns === 3 ? "grid content-start items-start grid-cols-2 gap-3 py-4 sm:grid-cols-3 sm:gap-5" : "grid min-h-full content-center items-start gap-6 py-4 sm:grid-cols-2 xl:grid-cols-3"} aria-label={`${project.title} media gallery`}>
          {project.media.map((item) => item.kind === "video"
            ? <VideoPlaceholder key={item.id} media={item} />
            : <ImageCard key={item.id} media={item} constrained onOpen={(element) => openPhoto(item, element)} />)}
        </div>
        {images.length > 0 && lightbox}
      </>
    );
  }

  return (
    <>
      {project.collectionIntroduction && <p className="mb-7 max-w-2xl text-sm leading-[1.8] text-muted-foreground">{project.collectionIntroduction}</p>}
      <div className="grid items-start gap-5 sm:grid-cols-2" aria-label={`${project.title} image gallery`}>
        {images.map((item) => (
          <ImageCard key={item.id} media={item} constrained={false} onOpen={(element) => openPhoto(item, element)} />
        ))}
      </div>
      {lightbox}
    </>
  );
}
