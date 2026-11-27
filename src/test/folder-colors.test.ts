import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { sections } from "@/lib/sections";

const styles = readFileSync(resolve(process.cwd(), "src/styles.css"), "utf8");

const homepageColours = [
  { slug: "experience", label: "Experience", token: "--archive-experience", colour: "#C58F60", className: "bg-archive-experience" },
  { slug: "projects", label: "Projects", token: "--archive-projects", colour: "#D99B9D", className: "bg-archive-projects" },
  { slug: "about", label: "About Me", token: "--archive-about", colour: "#88B59A", className: "bg-archive-about" },
  { slug: "contact", label: "Contact", token: "--archive-contact", colour: "#E7C46F", className: "bg-archive-contact" },
] as const;

describe("Homepage category folder colours", () => {
  it.each(homepageColours)("$label uses $colour", ({ slug, token, colour, className }) => {
    expect(styles).toContain(`${token}: ${colour};`);
    expect(sections.find((section) => section.slug === slug)?.color).toBe(className);
  });
});

const experienceColours = [
  { company: "Marina Bay Sands", divider: 1, token: "--experience-folder-mbs", colour: "#9DBBDD" },
  { company: "Motul", divider: 2, token: "--experience-folder-motul", colour: "#C9A39A" },
  { company: "Hogarth / L'Oréal", divider: 3, token: "--experience-folder-hogarth", colour: "#9EC5C1" },
  { company: "Artdecor", divider: 4, token: "--experience-folder-artdecor", colour: "#E3C77F" },
] as const;

describe("Experience folder colours", () => {
  it.each(experienceColours)("$company uses $colour", ({ divider, token, colour }) => {
    expect(styles).toContain(`${token}: ${colour};`);
    expect(styles).toContain(`.divider-${divider} { --folder-color: var(${token}); }`);
  });

  it("uses charcoal for folder titles, dates, tabs and supporting text", () => {
    expect(styles).toContain("--experience-ink: #343434;");
  });
});
