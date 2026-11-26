import { describe, expect, it } from "vitest";
import { livingArchiveEntries } from "@/lib/living-archive";
import { projects } from "@/lib/projects";

describe("Living homepage archive objects", () => {
  it("keeps four existing records decorative without navigation destinations", () => {
    expect(livingArchiveEntries.map((entry) => entry.title)).toEqual([
      "Short Film",
      "Photography",
      "Design Collection",
      "About Me",
    ]);
    for (const entry of livingArchiveEntries) {
      expect(entry).not.toHaveProperty("to");
    }
    expect(projects).toHaveLength(6);
  });

  it("uses a real supplied Photography image rather than stock imagery", () => {
    const entry = livingArchiveEntries.find((item) => item.id === "photography");
    const source = projects
      .find((project) => project.id === "photography")
      ?.media.find((media) => media.id === "photography-stairwell-light");

    expect(entry?.image?.src).toBe(source?.src);
    expect(entry?.image?.src).toMatch(/^\/__l5e\/assets-v1\//);
    expect(entry?.image?.alt).toBe(source?.label);
  });
});
