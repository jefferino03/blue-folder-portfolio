import { describe, expect, it } from "vitest";
import { projects } from "@/lib/projects";

describe("Project archive data", () => {
  it("stores Photography as the fifth image-gallery project", () => {
    expect(projects).toHaveLength(6);
    expect(projects[4]).toMatchObject({
      id: "photography",
      title: "Photography",
      category: "Photography",
      mediaType: "Image gallery",
    });
    expect(new Set(projects.map((project) => project.id)).size).toBe(6);
  });

  it("uses replaceable high-resolution Photography placeholders in both orientations", () => {
    const media = projects[4]!.media;
    expect(media.length).toBeGreaterThan(1);
    expect(media.every((item) => item.kind === "image" && !item.src && /high-resolution/i.test(item.label))).toBe(true);
    expect(new Set(media.map((item) => item.orientation))).toEqual(new Set(["landscape", "portrait"]));
    expect(media.some((item) => item.caption)).toBe(true);
    expect(media.some((item) => !item.caption)).toBe(true);
  });

  it("stores UNIQLO Style Creator as project 06 with three playable vertical videos", () => {
    const project = projects[5]!;
    expect(project).toMatchObject({
      id: "uniqlo-style-creator",
      category: "Fashion & Content Creation",
      mediaType: "Vertical video",
    });
    expect(project.media).toHaveLength(3);
    expect(project.media.every((item) => item.kind === "video" && item.orientation === "portrait" && item.src?.startsWith("/__l5e/assets-v1/"))).toBe(true);
    expect(new Set(project.media.map((item) => item.src)).size).toBe(3);
    expect(project.media.every((item) => !item.performanceMetrics)).toBe(true);
    expect(project.contributions).toHaveLength(4);
  });
});
