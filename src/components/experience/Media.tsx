import { FileText, Image, Video } from "lucide-react";
import type { ArchiveMedia } from "@/lib/experience";

const frameClass = (media: ArchiveMedia) => {
  if (media.orientation === "portrait") return media.kind === "video" ? "mx-auto w-full max-w-[330px] aspect-[9/16]" : "mx-auto w-full max-w-[330px] aspect-[3/4]";
  return media.kind === "video" ? "aspect-video" : "aspect-[4/3]";
};

export function MediaPlaceholder({ media }: { media: ArchiveMedia }) {
  const Icon = media.kind === "video" ? Video : media.kind === "document" ? FileText : Image;
  return (
    <figure className="min-w-0">
      <div className={`experience-media project-media-frame ${frameClass(media)} overflow-hidden border border-border bg-experience-neutral`}>
        {media.embedUrl ? <iframe src={media.embedUrl} title={media.label} className="h-full w-full" allowFullScreen />
          : media.src ? media.kind === "video" ? <video src={media.src} controls className="h-full w-full object-contain" aria-label={media.label} /> : <img src={media.src} alt={media.label} className="h-full w-full object-cover" loading="lazy" />
          : <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center text-muted-foreground"><Icon size={28} strokeWidth={1.25} aria-hidden="true" /><span className="max-w-64 text-sm leading-relaxed">{media.label}</span></div>}
      </div>
      {media.caption && <figcaption className={`mt-3 text-xs leading-relaxed text-muted-foreground ${media.orientation === "portrait" ? "mx-auto max-w-[330px]" : ""}`}>{media.caption}</figcaption>}
    </figure>
  );
}

export function MediaGallery({ media }: { media: ArchiveMedia[] }) {
  const portraitVideos = media.every((item) => item.kind === "video" && item.orientation === "portrait");
  const columns = media.length > 1 ? (portraitVideos && media.length > 2 ? "sm:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2") : "";
  return <div className={`grid gap-6 ${columns}`}>{media.map((item) => <MediaPlaceholder key={item.label} media={item} />)}</div>;
}