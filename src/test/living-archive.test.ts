import { describe, expect, it } from "vitest";
import { livingArchiveEntries } from "@/lib/living-archive";
import { projects } from "@/lib/projects";

describe("Living homepage archive objects", () => {
  it("uses four existing archive destinations without inventing project records", () => {
    expect(livingArchiveEntries.map((entry) => entry.title)).toEqual([
      "Short Film",
      "Photography",
      "Design Collection",
      "About Me",
    ]);
    expect(livingArchiveEntries.map((entry) => entry.to)).toEqual([
      "/projects",
      "/projects",
      "/projects",
      "/about",
    ]);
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
