import uniqloOutfit01 from "@/assets/uniqlo-outfit-01.jpg.asset.json";
import uniqloOutfit02 from "@/assets/uniqlo-outfit-02.jpg.asset.json";
import uniqloOutfit03 from "@/assets/uniqlo-outfit-03.jpg.asset.json";
import uniqloOutfit04 from "@/assets/uniqlo-outfit-04.jpg.asset.json";
import uniqloStyling01 from "@/assets/uniqlo-styling-01.mp4.asset.json";
import uniqloStyling02 from "@/assets/uniqlo-styling-02.mp4.asset.json";
import uniqloStyling03 from "@/assets/uniqlo-styling-03.mp4.asset.json";

export type ProjectCoverTheme = "film" | "shortform" | "zine" | "design" | "photography" | "fashion";

export type ProjectPerformanceMetric = {
  label: string;
  value: string;
};

export type ProjectMedia = {
  id: string;
  kind: "image" | "video";
  label: string;
  orientation: "landscape" | "portrait" | "square";
  src?: string;
  poster?: string;
  caption?: string;
  performanceMetrics?: ProjectPerformanceMetric[];
};

export type ProjectRecord = {
  id: string;
  title: string;
  category: string;
  year?: string;
  coverImage?: string;
  coverTheme: ProjectCoverTheme;
  mediaType: "Landscape video" | "Vertical video" | "Image gallery";
  subtitle?: string;
  description: string;
  creativeProcess: string;
  role: string;
  contributions?: string[];
  collectionIntroduction?: string;
  temporary: boolean;
  temporaryNote?: string;
  media: ProjectMedia[];
};

export const projects: ProjectRecord[] = [
  {
    id: "short-film",
    title: "Short Film",
    category: "Filmmaking",
    coverTheme: "film",
    mediaType: "Landscape video",
    description: "Temporary project description — replace with a short synopsis and the context behind the film.",
    creativeProcess: "Creative process placeholder — add notes about the concept, storyboard, production and edit later.",
    role: "Personal contribution placeholder — describe your role in the project here.",
    temporary: true,
    media: [
      { id: "short-film-video", kind: "video", label: "Short Film — 16:9 Video Coming Soon", orientation: "landscape" },
    ],
  },
  {
    id: "tiktok-video",
    title: "TikTok Video",
    category: "Short-form Video",
    coverTheme: "shortform",
    mediaType: "Vertical video",
    description: "Temporary project description — replace with the idea and intended audience for this vertical video.",
    creativeProcess: "Creative process placeholder — add details about the concept, filming and short-form edit later.",
    role: "Personal contribution placeholder — describe your role in the project here.",
    temporary: true,
    media: [
      { id: "tiktok-video-video", kind: "video", label: "TikTok Video — 9:16 Video Coming Soon", orientation: "portrait" },
    ],
  },
  {
    id: "travel-zine",
    title: "Travel Zine",
    category: "Arts & Crafts",
    coverTheme: "zine",
    mediaType: "Image gallery",
    description: "Temporary project description — replace with an introduction to the zine and its making.",
    creativeProcess: "Creative process placeholder — add notes about the format, materials, layout and assembly later.",
    role: "Personal contribution placeholder — describe your role in the project here.",
    temporary: true,
    media: [
      { id: "zine-cover", kind: "image", label: "Zine Cover — Photo Coming Soon", orientation: "portrait", caption: "Caption placeholder for the zine cover." },
      { id: "zine-spread", kind: "image", label: "Zine Spread — Photo Coming Soon", orientation: "landscape" },
      { id: "zine-details", kind: "image", label: "Zine Details — Photo Coming Soon", orientation: "square" },
      { id: "zine-craft", kind: "image", label: "Zine Craft Process — Photo Coming Soon", orientation: "landscape" },
    ],
  },
  {
    id: "design-collection",
    title: "Design Collection",
    category: "Graphic Design",
    coverTheme: "design",
    mediaType: "Image gallery",
    description: "Temporary project description — replace with an introduction to the design collection.",
    creativeProcess: "Creative process placeholder — add notes about the brief, visual direction and iterations later.",
    role: "Personal contribution placeholder — describe your role in the project here.",
    temporary: true,
    media: [
      { id: "design-poster", kind: "image", label: "Design Artifact 01 — Image Coming Soon", orientation: "portrait" },
      { id: "design-layout", kind: "image", label: "Design Artifact 02 — Image Coming Soon", orientation: "landscape" },
      { id: "design-detail", kind: "image", label: "Design Artifact 03 — Image Coming Soon", orientation: "square" },
      { id: "design-application", kind: "image", label: "Design Artifact 04 — Image Coming Soon", orientation: "landscape" },
    ],
  },
  {
    id: "photography",
    title: "Photography",
    category: "Photography",
    coverTheme: "photography",
    mediaType: "Image gallery",
    description: "Photography project description placeholder — to be replaced later.",
    creativeProcess: "Creative process placeholder — add notes about the photographic approach and selection process later.",
    role: "Personal contribution placeholder — describe your role in this collection here.",
    collectionIntroduction: "Collection introduction coming soon. This space will introduce the themes, moments and approach behind the photographs.",
    temporary: true,
    media: [
      { id: "photography-01", kind: "image", label: "High-resolution Photograph 01 — Image Coming Soon", orientation: "landscape", caption: "Optional caption placeholder — add location or context here." },
      { id: "photography-02", kind: "image", label: "High-resolution Photograph 02 — Image Coming Soon", orientation: "portrait" },
      { id: "photography-03", kind: "image", label: "High-resolution Photograph 03 — Image Coming Soon", orientation: "landscape" },
      { id: "photography-04", kind: "image", label: "High-resolution Photograph 04 — Image Coming Soon", orientation: "portrait", caption: "Optional caption placeholder — add a note about this photograph." },
      { id: "photography-05", kind: "image", label: "High-resolution Photograph 05 — Image Coming Soon", orientation: "landscape" },
      { id: "photography-06", kind: "image", label: "High-resolution Photograph 06 — Image Coming Soon", orientation: "portrait" },
    ],
  },
  {
    id: "uniqlo-style-creator",
    title: "UNIQLO Style Creator",
    category: "Fashion & Content Creation",
    coverTheme: "fashion",
    mediaType: "Vertical video",
    subtitle: "Fashion · Styling · Short-form Content",
    description: "As someone with a strong interest in fashion and personal styling, being a UNIQLO Style Creator gave me the opportunity to combine my love for fashion with content creation.\n\nThrough short-form videos, I explored different outfit combinations and styling ideas, using visual storytelling to showcase how everyday clothing can be styled in different ways.",
    creativeProcess: "Exploring outfit combinations and styling ideas through short-form visual storytelling.",
    role: "UNIQLO Style Creator",
    contributions: [
      "Outfit styling",
      "Fashion content creation",
      "Short-form video production",
      "Personal style storytelling",
    ],
    temporary: true,
    temporaryNote: "Temporary cover artwork. The three styling videos and four outfit photographs are included in the media gallery.",
    media: [
      { id: "uniqlo-styling-01", kind: "video", label: "UNIQLO Styling Video 01", orientation: "portrait", src: uniqloStyling01.url },
      { id: "uniqlo-styling-02", kind: "video", label: "UNIQLO Styling Video 02", orientation: "portrait", src: uniqloStyling02.url },
      { id: "uniqlo-styling-03", kind: "video", label: "UNIQLO Styling Video 03", orientation: "portrait", src: uniqloStyling03.url },
      { id: "uniqlo-outfit-01", kind: "image", label: "UNIQLO Outfit Photograph 01", orientation: "portrait", src: uniqloOutfit01.url, caption: "Caramel polo shirt, pleated black shorts and white sneakers." },
      { id: "uniqlo-outfit-02", kind: "image", label: "UNIQLO Outfit Photograph 02", orientation: "portrait", src: uniqloOutfit02.url, caption: "Open blue striped shirt over a white tee with dark wide-leg denim." },
      { id: "uniqlo-outfit-03", kind: "image", label: "UNIQLO Outfit Photograph 03", orientation: "portrait", src: uniqloOutfit03.url, caption: "Charcoal knit cardigan over a white tee with cream trousers." },
      { id: "uniqlo-outfit-04", kind: "image", label: "UNIQLO Outfit Photograph 04", orientation: "portrait", src: uniqloOutfit04.url, caption: "Cream bomber jacket over a dark shirt with black trousers." },
    ],
  },
];
