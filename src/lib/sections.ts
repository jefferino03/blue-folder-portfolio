export const sections = [
  { slug: "experience", label: "Experience", color: "bg-archive-experience", rotate: -4, x: -78, y: -76 },
  { slug: "projects", label: "Projects", color: "bg-archive-projects", rotate: 2, x: -26, y: -80 },
  { slug: "about", label: "About Me", color: "bg-archive-about", rotate: -2, x: 26, y: -74 },
  { slug: "contact", label: "Contact", color: "bg-archive-contact", rotate: 4, x: 78, y: -78 },
] as const;
export type SectionSlug = (typeof sections)[number]["slug"];
