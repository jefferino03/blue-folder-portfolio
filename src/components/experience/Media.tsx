import { ArrowUpRight, FileText, Image, Video } from "lucide-react";
import type { ArchiveMedia } from "@/lib/experience";

const widthClass = (media: ArchiveMedia) => media.orientation === "portrait" ? (media.featured ? "mx-auto w-full max-w-[460px]" : "mx-auto w-full max-w-[330px]") : "w-full";

const aspectClass = (media: ArchiveMedia) => media.aspect ?? (media.orientation === "portrait"
  ? media.kind === "video" ? "aspect-[9/16]" : media.featured ? "aspect-[4/5]" : "aspect-[3/4]"
  : media.kind === "video" ? "aspect-video" : "aspect-[4/3]");

const frameClass = (media: ArchiveMedia) => `${widthClass(media)} ${aspectClass(media)}`;

export function MediaPlaceholder({ media }: { media: ArchiveMedia }) {
  const Icon = media.kind === "video" ? Video : media.kind === "document" ? FileText : Image;
  const frame = (
    <div className={`experience-media project-media-frame ${frameClass(media)} overflow-hidden border border-border bg-experience-neutral transition duration-200 group-hover:-translate-y-0.5 group-hover:shadow-file-lift`}>
      {media.embedUrl ? <iframe src={media.embedUrl} title={media.label} className="h-full w-full" allowFullScreen />
        : media.src ? media.kind === "video" ? <video src={media.src} poster={media.poster} controls className="h-full w-full object-contain" aria-label={media.label} /> : <img src={media.src} alt={media.label} className="h-full w-full object-cover" loading="lazy" />
        : <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center text-muted-foreground"><Icon size={28} strokeWidth={1.25} aria-hidden="true" /><span className="max-w-64 text-sm leading-relaxed">{media.label}</span></div>}
    </div>
  );
  return (
    <figure className={`min-w-0 ${media.fullWidth ? "sm:col-span-2" : ""}`}>
      {media.href
        ? <a href={media.href} target="_blank" rel="noopener noreferrer" className="experience-media-link group block min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2">
            {frame}
            <span className={`mt-3 flex ${widthClass(media)}`}><span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground underline-offset-4 transition-colors group-hover:text-foreground group-hover:underline"><ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />{media.hrefLabel ?? "View the original post"}</span></span>
          </a>
        : frame}
      {media.caption && <figcaption className={`mt-3 text-xs leading-relaxed text-muted-foreground ${widthClass(media)}`}>{media.caption}</figcaption>}
    </figure>
  );
}

export function MediaGallery({ media }: { media: ArchiveMedia[] }) {
  const portraitVideos = media.every((item) => item.kind === "video" && item.orientation === "portrait");
  const columns = media.length > 1 ? (portraitVideos && media.length > 2 ? "sm:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2") : "";
  return <div className={`grid gap-6 ${columns}`}>{media.map((item) => <MediaPlaceholder key={item.label} media={item} />)}</div>;
}
