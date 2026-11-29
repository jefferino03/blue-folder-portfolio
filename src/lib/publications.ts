import type { ProjectCoverTheme } from "@/lib/projects";

export type DecorativePublicationTheme =
  | "decor-cream"
  | "decor-blue"
  | "decor-pink"
  | "decor-orange"
  | "decor-green"
  | "decor-navy"
  | "decor-yellow"
  | "decor-red";

type PublicationDimensions = {
  id: string;
  height: number;
  spineWidth: number;
  coverWidth: number;
  lean: number;
  publicationType: string;
};

export type ProjectPublication = PublicationDimensions & {
  type: "project";
  projectId: string;
  theme: ProjectCoverTheme;
};

export type DecorativePublication = PublicationDimensions & {
  type: "decorative";
  title: string;
  volume: string;
  theme: DecorativePublicationTheme;
};

export type PublicationEntry = ProjectPublication | DecorativePublication;

const publications: PublicationEntry[] = [
  {
    id: "decor-visual-notes",
    type: "decorative",
    title: "Visual Notes",
    volume: "VOL. 01",
    height: 318,
    spineWidth: 40,
    coverWidth: 178,
    lean: -2,
    publicationType: "Creative journal",
    theme: "decor-pink",
  },
  {
    id: "decor-collected-ideas",
    type: "decorative",
    title: "Collected Ideas",
    volume: "ARCHIVE",
    height: 366,
    spineWidth: 52,
    coverWidth: 205,
    lean: 1,
    publicationType: "Hardcover book",
    theme: "decor-cream",
  },
  {
    id: "decor-studies-colour",
    type: "decorative",
    title: "Studies in Colour",
    volume: "STUDIES",
    height: 286,
    spineWidth: 34,
    coverWidth: 165,
    lean: -3,
    publicationType: "Paperback",
    theme: "decor-orange",
  },
  {
    id: "project-short-film",
    type: "project",
    projectId: "short-film",
    height: 378,
    spineWidth: 56,
    coverWidth: 238,
    lean: -1,
    publicationType: "Cinematic hardcover",
    theme: "film",
  },
  {
    id: "decor-everyday-objects",
    type: "decorative",
    title: "Everyday Objects",
    volume: "OBSERVATIONS",
    height: 344,
    spineWidth: 42,
    coverWidth: 190,
    lean: 2,
    publicationType: "Creative journal",
    theme: "decor-green",
  },
  {
    id: "decor-creative-process",
    type: "decorative",
    title: "Creative Process",
    volume: "NOTES",
    height: 394,
    spineWidth: 48,
    coverWidth: 210,
    lean: -1,
    publicationType: "Hardcover book",
    theme: "decor-navy",
  },
  {
    id: "project-tiktok",
    type: "project",
    projectId: "tiktok-video",
    height: 338,
    spineWidth: 34,
    coverWidth: 210,
    lean: 1,
    publicationType: "Contemporary magazine",
    theme: "shortform",
  },
  {
    id: "decor-volume-001",
    type: "decorative",
    title: "Volume 001",
    volume: "FIRST EDITION",
    height: 302,
    spineWidth: 30,
    coverWidth: 164,
    lean: 3,
    publicationType: "Slim magazine",
    theme: "decor-yellow",
  },
  {
    id: "project-zines",
    type: "project",
    projectId: "zines",
    height: 292,
    spineWidth: 25,
    coverWidth: 188,
    lean: -2,
    publicationType: "Handmade booklet",
    theme: "zine",
  },
  {
    id: "decor-field-notes",
    type: "decorative",
    title: "Field Notes",
    volume: "SERIES 04",
    height: 356,
    spineWidth: 38,
    coverWidth: 184,
    lean: 1,
    publicationType: "Narrow booklet",
    theme: "decor-blue",
  },
  {
    id: "project-design",
    type: "project",
    projectId: "design-collection",
    height: 364,
    spineWidth: 48,
    coverWidth: 232,
    lean: 0,
    publicationType: "Graphic-design publication",
    theme: "design",
  },
  {
    id: "decor-material-studies",
    type: "decorative",
    title: "Material Studies",
    volume: "REFERENCE",
    height: 326,
    spineWidth: 44,
    coverWidth: 194,
    lean: -2,
    publicationType: "Paperback",
    theme: "decor-red",
  },
  {
    id: "project-photography",
    type: "project",
    projectId: "photography",
    height: 414,
    spineWidth: 62,
    coverWidth: 272,
    lean: 0,
    publicationType: "Photography book",
    theme: "photography",
  },
  {
    id: "decor-drafts-details",
    type: "decorative",
    title: "Drafts & Details",
    volume: "WORKING NOTES",
    height: 370,
    spineWidth: 36,
    coverWidth: 190,
    lean: 2,
    publicationType: "Creative journal",
    theme: "decor-cream",
  },
  {
    id: "project-uniqlo",
    type: "project",
    projectId: "uniqlo-style-creator",
    height: 432,
    spineWidth: 45,
    coverWidth: 234,
    lean: 1,
    publicationType: "Fashion lookbook",
    theme: "fashion",
  },
  {
    id: "decor-index-making",
    type: "decorative",
    title: "Index of Making",
    volume: "A—Z",
    height: 348,
    spineWidth: 50,
    coverWidth: 202,
    lean: -1,
    publicationType: "Hardcover book",
    theme: "decor-blue",
  },
  {
    id: "decor-offcuts",
    type: "decorative",
    title: "Offcuts",
    volume: "VOL. 02",
    height: 278,
    spineWidth: 29,
    coverWidth: 158,
    lean: 3,
    publicationType: "Narrow booklet",
    theme: "decor-pink",
  },
];

const decorativePublications = publications.filter(
  (entry): entry is DecorativePublication => entry.type === "decorative",
);
const projectPublications = publications.filter(
  (entry): entry is ProjectPublication => entry.type === "project",
);

const leftExtras: DecorativePublication[] = [
  {
    id: "decor-observations",
    type: "decorative",
    title: "Observations",
    volume: "VOL. 04",
    height: 300,
    spineWidth: 38,
    coverWidth: 170,
    lean: -1,
    publicationType: "Clothbound notebook",
    theme: "decor-navy",
  },
  {
    id: "decor-archive-notes",
    type: "decorative",
    title: "Archive Notes",
    volume: "NOTES",
    height: 342,
    spineWidth: 46,
    coverWidth: 190,
    lean: 2,
    publicationType: "Hardcover book",
    theme: "decor-yellow",
  },
  {
    id: "decor-visual-studies",
    type: "decorative",
    title: "Visual Studies",
    volume: "STUDIES",
    height: 292,
    spineWidth: 32,
    coverWidth: 160,
    lean: -2,
    publicationType: "Paperback",
    theme: "decor-green",
  },
];
const rightExtras: DecorativePublication[] = [
  {
    id: "decor-volume-01",
    type: "decorative",
    title: "Volume 01",
    volume: "VOL. 01",
    height: 330,
    spineWidth: 44,
    coverWidth: 186,
    lean: 1,
    publicationType: "Hardcover book",
    theme: "decor-cream",
  },
  {
    id: "decor-margin-notes",
    type: "decorative",
    title: "Margin Notes",
    volume: "VOL. 07",
    height: 304,
    spineWidth: 36,
    coverWidth: 168,
    lean: -2,
    publicationType: "Clothbound notebook",
    theme: "decor-orange",
  },
];

/** Decorative fillers per side; the outermost are dropped first on narrower viewports. */
export const MAX_FILLERS_PER_SIDE = 8;
export const MIN_FILLERS_PER_SIDE = 5;

export const publicationArchive: PublicationEntry[] = [
  ...leftExtras,
  ...decorativePublications.slice(0, 5),
  ...projectPublications,
  ...decorativePublications.slice(5),
  ...rightExtras,
];

/** Trim fillers symmetrically from the outer edges, keeping the projects centred. */
export function trimFillers(entries: PublicationEntry[], perSide: number): PublicationEntry[] {
  const first = entries.findIndex((e) => e.type === "project");
  let last = -1;
  entries.forEach((e, i) => {
    if (e.type === "project") last = i;
  });
  if (first < 0) return entries;
  const leftStart = Math.max(0, first - perSide);
  return entries.slice(leftStart, Math.min(entries.length, last + 1 + perSide));
}

const fillerThemes: DecorativePublicationTheme[] = [
  "decor-cream", "decor-blue", "decor-pink", "decor-orange",
  "decor-green", "decor-navy", "decor-yellow", "decor-red",
];
const fillerTitles = [
  "Loose Leaf", "Sketchbook", "Contact Sheets", "Proofs", "Fragments", "Swatches",
  "Reference", "Annotations", "Small Hours", "Collected Works", "Paper Trail", "Outtakes",
  "Ephemera", "Studio Log", "Test Prints", "Clippings",
];
const fillerVolumes = ["VOL. 03", "NOTES", "SERIES 02", "ARCHIVE", "VOL. 09", "STUDIES", "INDEX", "VOL. 12"];

/** Deterministic extra filler (stable across renders); side + distance from the base set. */
function generatedFiller(side: "l" | "r", n: number): DecorativePublication {
  const seed = (n + 1) * (side === "l" ? 7 : 11) + (side === "l" ? 3 : 5);
  const pick = (mod: number, salt: number) => (seed * 31 + salt * 17) % mod;
  const spineWidth = 28 + pick(26, 1);
  return {
    id: `decor-gen-${side}-${n}`,
    type: "decorative",
    title: fillerTitles[(n * 2 + (side === "l" ? 0 : 1)) % fillerTitles.length]!,
    volume: fillerVolumes[pick(fillerVolumes.length, 3)]!,
    height: 282 + pick(110, 4),
    spineWidth,
    coverWidth: spineWidth + 130 + pick(50, 5),
    lean: pick(7, 6) - 3,
    publicationType: "Decorative filler",
    theme: fillerThemes[(pick(5, 7) + n * 3 + (side === "l" ? 0 : 4)) % fillerThemes.length]!,
  };
}

/** Shelf with exactly `perSide` fillers each side: base fillers first, then generated ones outward. */
export function buildShelf(perSide: number): PublicationEntry[] {
  const trimmed = trimFillers(publicationArchive, perSide);
  const first = publicationArchive.findIndex((e) => e.type === "project");
  const extra = Math.max(0, perSide - first);
  const left = Array.from({ length: extra }, (_, i) => generatedFiller("l", extra - 1 - i));
  const right = Array.from({ length: extra }, (_, i) => generatedFiller("r", i));
  return [...left, ...trimmed, ...right];
}
