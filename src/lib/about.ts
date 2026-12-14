import aboutProfilePhoto from "@/assets/about-profile-photo.jpg.asset.json";
import aboutEarphones from "@/assets/about-earphones.png.asset.json";
import aboutCrumpledPaper from "@/assets/about-crumpled-paper.png.asset.json";
import aboutMechanicalKeyboard from "@/assets/about-mechanical-keyboard.png.asset.json";
import aboutClosedMacbook from "@/assets/about-closed-macbook.png.asset.json";
import aboutFujifilmCamera from "@/assets/about-fujifilm-camera-clean.png.asset.json";
import aboutPaperClips from "@/assets/about-paper-clips.png.asset.json";
import aboutPenHolder from "@/assets/about-pen-holder.png.asset.json";

export const aboutDeskPaperClips = {
  id: "colourful-paper-clips",
  label: "Twelve colourful metallic paper clips with a transparent background",
  src: aboutPaperClips.url,
} as const;

export const aboutDeskPenHolder = {
  id: "colourful-pen-holder",
  label: "Circular charcoal mesh holder filled with colourful pens and markers",
  src: aboutPenHolder.url,
} as const;

export const aboutDeskCamera = {
  id: "fujifilm-camera",
  label: "Original silver and black Fujifilm camera cutout",
  src: aboutFujifilmCamera.url,
} as const;

export const aboutDeskMacbook = {
  id: "macbook",
  label: "Original closed silver MacBook cutout",
  src: aboutClosedMacbook.url,
} as const;

export const aboutDeskObjects = [
  {
    id: "crumpled-paper",
    label: "Crumpled paper photograph",
    src: aboutCrumpledPaper.url,
  },
  {
    id: "earphones",
    label: "Wired earphones photograph",
    src: aboutEarphones.url,
  },
  {
    id: "keyboard",
    label: "White and grey mechanical keyboard with yellow spacebar photograph",
    src: aboutMechanicalKeyboard.url,
  },
] as const;

export type AboutPhoto = {
  id: string;
  label: string;
  src?: string;
  alt?: string;
  caption?: string;
};

export type AboutInterest = {
  id: string;
  title: string;
  detail: string;
  icon: "film" | "camera" | "travel" | "craft" | "fashion";
  accent: "bg-sky" | "bg-rose" | "bg-sage" | "bg-mustard";
};

export const aboutProfile = {
  name: "Jeff",
  heading: "Hello, I'm Jeff.",
  subtitle: "Communications, marketing & creative storytelling.",
  status: "CURRENTLY: EXPLORING & CREATING",
  profilePhoto: {
    id: "profile",
    label: "Profile photograph",
    src: aboutProfilePhoto.url,
    alt: "Jeff sitting on a concrete staircase wearing a striped shirt and glasses",
  } satisfies AboutPhoto,
  professionalInterests: [
    "Marketing & Communications",
    "Creative Production",
    "Storytelling & Content",
  ],
  introduction: [
    "Hello, I'm Jeff!",
    "I'm a Communications and New Media and Psychology undergraduate at the National University of Singapore, with a love for storytelling, creativity, and understanding what makes people tick.",
    "My interests lie at the intersection of marketing, communications, and creative production. Whether I'm developing content, working on a campaign, or experimenting with a new creative idea, I enjoy finding ways to turn thoughts into something tangible.",
    "Outside of work, I love exploring different creative mediums, from filmmaking and photography to making travel zines and other little projects.",
    "This archive is a collection of the experiences, ideas, and things I've made along the way.",
  ],
};

export const aboutInterests: AboutInterest[] = [
  {
    id: "filmmaking",
    title: "Filmmaking",
    detail: "Stories told through motion.",
    icon: "film",
    accent: "bg-sky",
  },
  {
    id: "photography",
    title: "Photography",
    detail: "Collecting light and little moments.",
    icon: "camera",
    accent: "bg-rose",
  },
  {
    id: "travel",
    title: "Travel",
    detail: "New places, noted along the way.",
    icon: "travel",
    accent: "bg-sage",
  },
  {
    id: "arts-crafts",
    title: "Arts & Crafts",
    detail: "Travel zines and things made by hand.",
    icon: "craft",
    accent: "bg-mustard",
  },
  {
    id: "fashion-styling",
    title: "Fashion & Styling",
    detail: "Exploring personal style, outfits, and self-expression.",
    icon: "fashion",
    accent: "bg-sky",
  },
];

export type ToolkitSoftware = {
  id: "capcut" | "premiere" | "photoshop" | "canva" | "microsoft365";
  name: string;
};

export const aboutToolkit = {
  software: [
    { id: "capcut", name: "CapCut" },
    { id: "premiere", name: "Adobe Premiere Pro" },
    { id: "photoshop", name: "Adobe Photoshop" },
    { id: "canva", name: "Canva" },
    { id: "microsoft365", name: "Microsoft 365" },
  ] satisfies ToolkitSoftware[],
  skills: [
    "Videography",
    "Video Editing",
    "Photography",
    "Content Creation",
    "Visual Storytelling",
    "Social Media Content",
    "Copywriting",
    "Campaign Planning",
    "Marketing Communications",
    "Creative Production",
  ],
  languages: [
    { id: "english", name: "English" },
    { id: "mandarin", name: "Mandarin", native: "中文" },
  ],
};
