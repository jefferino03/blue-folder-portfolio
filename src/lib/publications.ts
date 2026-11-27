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

export const publicationArchive: PublicationEntry[] = [
  ...decorativePublications.slice(0, 5),
  ...projectPublications,
  ...decorativePublications.slice(5),
];
