import { projects } from "@/lib/projects";

export type LivingArchiveEntry = {
  id: "film" | "photography" | "document" | "personal";
  kind: "folder" | "photograph" | "document";
  title: string;
  meta: string;
  to: "/projects" | "/about";
  image?: { src: string; alt: string };
};

function project(id: string) {
  const record = projects.find((item) => item.id === id);
  if (!record) throw new Error(`Missing homepage archive project: ${id}`);
  return record;
}

function fileNumber(id: string) {
  const index = projects.findIndex((item) => item.id === id);
  if (index < 0) throw new Error(`Missing homepage archive project: ${id}`);
  return `FILE 02.${String(index + 1).padStart(2, "0")}`;
}

const film = project("short-film");
const photography = project("photography");
const design = project("design-collection");
const photograph = photography.media.find(
  (item) => item.id === "photography-stairwell-light" && item.src,
);

export const livingArchiveEntries: LivingArchiveEntry[] = [
  { id: "film", kind: "folder", title: film.title, meta: fileNumber(film.id), to: "/projects" },
  {
    id: "photography",
    kind: "photograph",
    title: photography.title,
    meta: fileNumber(photography.id),
    to: "/projects",
    ...(photograph?.src ? { image: { src: photograph.src, alt: photograph.label } } : {}),
  },
  {
    id: "document",
    kind: "document",
    title: design.title,
    meta: fileNumber(design.id),
    to: "/projects",
  },
  { id: "personal", kind: "folder", title: "About Me", meta: "FILE 003", to: "/about" },
];
