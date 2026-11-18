export const sections = [
  { slug: "experience", label: "Experience", color: "bg-kraft", rotate: -4, x: -78, y: -76 },
  { slug: "projects", label: "Projects", color: "bg-sage", rotate: 2, x: -26, y: -80 },
  { slug: "about", label: "About Me", color: "bg-rose", rotate: -2, x: 26, y: -74 },
  { slug: "contact", label: "Contact", color: "bg-mustard", rotate: 4, x: 78, y: -78 },
] as const;
export type SectionSlug = (typeof sections)[number]["slug"];
