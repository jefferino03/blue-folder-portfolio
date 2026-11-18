export const sections = [
  { slug: "experience", label: "Experience", color: "bg-kraft", rotate: -7, x: -18, y: 6 },
  { slug: "projects", label: "Projects", color: "bg-sage", rotate: 4, x: -6, y: -4 },
  { slug: "about", label: "About Me", color: "bg-rose", rotate: -3, x: 6, y: 4 },
  { slug: "contact", label: "Contact", color: "bg-mustard", rotate: 6, x: 18, y: -6 },
] as const;
export type SectionSlug = (typeof sections)[number]["slug"];
