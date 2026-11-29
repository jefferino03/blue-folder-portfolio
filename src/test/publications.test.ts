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
    expect(publicationArchive).toHaveLength(22);
  });

  it("centres the six real projects with eleven decorative books framing both sides", () => {
    const projectPositions = publicationArchive.flatMap((entry, index) =>
      entry.type === "project" ? [index] : [],
    );
    const decorative = publicationArchive.filter((entry) => entry.type === "decorative");

    expect(decorative).toHaveLength(16);
    expect(new Set(decorative.map((entry) => entry.id)).size).toBe(16);
    expect(decorative.every((entry) => entry.title.length > 0 && entry.volume.length > 0)).toBe(
      true,
    );
    expect(projectPositions).toEqual([8, 9, 10, 11, 12, 13]);
    expect(publicationArchive.slice(0, 8).every((entry) => entry.type === "decorative")).toBe(true);
    expect(publicationArchive.slice(14).every((entry) => entry.type === "decorative")).toBe(true);
  });

  it("gives every physical publication a stable spine, cover and baseline height", () => {
    for (const entry of publicationArchive) {
      expect(entry.height).toBeGreaterThan(0);
      expect(entry.spineWidth).toBeGreaterThan(0);
      expect(entry.coverWidth).toBeGreaterThan(entry.spineWidth);
    }
  });

  it("trims fillers symmetrically while keeping all six projects", async () => {
    const { trimFillers } = await import("@/lib/publications");
    const trimmed = trimFillers(publicationArchive, 5);
    expect(trimmed).toHaveLength(16);
    expect(trimmed.filter((e) => e.type === "project")).toHaveLength(6);
    expect(trimmed.slice(0, 5).every((e) => e.type === "decorative")).toBe(true);
    expect(trimmed.slice(11).every((e) => e.type === "decorative")).toBe(true);
  });

  it("builds a stable, balanced shelf with generated fillers beyond the base set", async () => {
    const { buildShelf } = await import("@/lib/publications");
    const shelf = buildShelf(14);
    const ids = shelf.map((e) => e.id);
    expect(shelf).toHaveLength(34);
    expect(new Set(ids).size).toBe(34);
    expect(shelf.slice(14, 20).every((e) => e.type === "project")).toBe(true);
    expect(buildShelf(14).map((e) => e.id)).toEqual(ids);
  });
});
