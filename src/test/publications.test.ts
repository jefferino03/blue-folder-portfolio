import { describe, expect, it } from "vitest";
import { publicationArchive } from "@/lib/publications";
import { projects } from "@/lib/projects";

describe("Projects publication archive", () => {
  it("contains exactly the six existing projects in their original order", () => {
    expect(publicationArchive.map((entry) => entry.projectId)).toEqual(
      projects.map((project) => project.id),
    );
    expect(publicationArchive).toHaveLength(6);
    expect(new Set(publicationArchive.map((entry) => entry.projectId)).size).toBe(6);
    expect(publicationArchive.every((entry) => entry.type === "project")).toBe(true);
  });

  it("gives every real publication a stable spine, larger cover and varied physical height", () => {
    for (const entry of publicationArchive) {
      expect(entry.height).toBeGreaterThan(0);
      expect(entry.spineWidth).toBeGreaterThanOrEqual(42);
      expect(entry.spineWidth).toBeLessThanOrEqual(62);
      expect(entry.coverWidth).toBeGreaterThanOrEqual(205);
      expect(entry.coverWidth).toBeLessThanOrEqual(275);
      expect(entry.coverWidth).toBeGreaterThan(entry.spineWidth);
    }
    expect(new Set(publicationArchive.map((entry) => entry.height)).size).toBe(6);
  });
});
