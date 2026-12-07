import type { ProjectCoverTheme } from "@/lib/projects";

type PublicationDimensions = {
  id: string;
  height: number;
  spineWidth: number;
  coverWidth: number;
  lean: number;
  /** Closed resting rotation: 90° is spine-on, with a subtle cover sliver either side. */
  restingTurn: number;
  publicationType: string;
};

export type ProjectPublication = PublicationDimensions & {
  type: "project";
  projectId: string;
  theme: ProjectCoverTheme;
};

export type PublicationEntry = ProjectPublication;

/** The complete Projects shelf: six real projects, with no decorative publications. */
export const publicationArchive: PublicationEntry[] = [
  {
    id: "project-short-film",
    type: "project",
    projectId: "short-film",
    height: 378,
    spineWidth: 52,
    coverWidth: 250,
    lean: -1,
    restingTurn: 82,
    publicationType: "Cinematic hardcover",
    theme: "film",
  },
  {
    id: "project-tiktok",
    type: "project",
    projectId: "tiktok-video",
    height: 338,
    spineWidth: 48,
    coverWidth: 225,
    lean: 1,
    restingTurn: 85,
    publicationType: "Contemporary magazine",
    theme: "shortform",
  },
  {
    id: "project-zines",
    type: "project",
    projectId: "zines",
    height: 292,
    spineWidth: 42,
    coverWidth: 205,
    lean: -1,
    restingTurn: 79,
    publicationType: "Handmade booklet",
    theme: "zine",
  },
  {
    id: "project-design",
    type: "project",
    projectId: "school-projects",
    height: 364,
    spineWidth: 56,
    coverWidth: 250,
    lean: 0,
    restingTurn: 96,
    publicationType: "Mixed media collection",
    theme: "design",
  },
  {
    id: "project-photography",
    type: "project",
    projectId: "photography",
    height: 414,
    spineWidth: 62,
    coverWidth: 275,
    lean: 0,
    restingTurn: 83,
    publicationType: "Photography book",
    theme: "photography",
  },
  {
    id: "project-uniqlo",
    type: "project",
    projectId: "uniqlo-style-creator",
    height: 432,
    spineWidth: 54,
    coverWidth: 250,
    lean: 1,
    restingTurn: 95,
    publicationType: "Fashion lookbook",
    theme: "fashion",
  },
];
