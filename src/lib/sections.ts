export const sections = [
  { slug: "experience", label: "Experience", color: "bg-kraft", rotate: -17, x: -39, y: -58 },
  { slug: "projects", label: "Projects", color: "bg-sage", rotate: -6, x: -12, y: -84 },
  { slug: "about", label: "About Me", color: "bg-rose", rotate: 8, x: 11, y: -80 },
  { slug: "contact", label: "Contact", color: "bg-mustard", rotate: 19, x: 31, y: -53 },
] as const;
export type SectionSlug = (typeof sections)[number]["slug"];
