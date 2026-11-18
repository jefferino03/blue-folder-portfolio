import { describe, expect, it } from "vitest";
import { projects } from "@/lib/projects";

describe("Project archive data", () => {
  it("stores Photography as the fifth image-gallery project", () => {
    expect(projects).toHaveLength(5);
    expect(projects[4]).toMatchObject({
      id: "photography",
      title: "Photography",
      category: "Photography",
      mediaType: "Image gallery",
    });
    expect(new Set(projects.map((project) => project.id)).size).toBe(5);
  });

  it("uses replaceable high-resolution Photography placeholders in both orientations", () => {
    const media = projects[4]!.media;
    expect(media.length).toBeGreaterThan(1);
    expect(media.every((item) => item.kind === "image" && !item.src && /high-resolution/i.test(item.label))).toBe(true);
    expect(new Set(media.map((item) => item.orientation))).toEqual(new Set(["landscape", "portrait"]));
    expect(media.some((item) => item.caption)).toBe(true);
    expect(media.some((item) => !item.caption)).toBe(true);
  });
});
