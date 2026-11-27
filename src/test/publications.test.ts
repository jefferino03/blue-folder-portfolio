import { describe, expect, it } from "vitest";
import { publicationArchive } from "@/lib/publications";
import { projects } from "@/lib/projects";

describe("Projects publication archive", () => {
  it("keeps exactly the six existing projects as the only selectable publications", () => {
    const interactive = publicationArchive.filter((entry) => entry.type === "project");

    expect(interactive.map((entry) => entry.projectId)).toEqual(
      projects.map((project) => project.id),
    );
    expect(new Set(interactive.map((entry) => entry.projectId)).size).toBe(6);
    expect(publicationArchive).toHaveLength(17);
  });

  it("centres the six real projects with eleven decorative books framing both sides", () => {
    const projectPositions = publicationArchive.flatMap((entry, index) =>
      entry.type === "project" ? [index] : [],
    );
    const decorative = publicationArchive.filter((entry) => entry.type === "decorative");

    expect(decorative).toHaveLength(11);
    expect(new Set(decorative.map((entry) => entry.id)).size).toBe(11);
    expect(decorative.every((entry) => entry.title.length > 0 && entry.volume.length > 0)).toBe(
      true,
    );
    expect(projectPositions).toEqual([5, 6, 7, 8, 9, 10]);
    expect(publicationArchive.slice(0, 5).every((entry) => entry.type === "decorative")).toBe(true);
    expect(publicationArchive.slice(11).every((entry) => entry.type === "decorative")).toBe(true);
  });

  it("gives every physical publication a stable spine, cover and baseline height", () => {
    for (const entry of publicationArchive) {
      expect(entry.height).toBeGreaterThan(0);
      expect(entry.spineWidth).toBeGreaterThan(0);
      expect(entry.coverWidth).toBeGreaterThan(entry.spineWidth);
    }
  });
});
