import { describe, expect, it } from "vitest";
import uniqloOutfit01 from "@/assets/uniqlo-outfit-01.jpg.asset.json";
import uniqloOutfit02 from "@/assets/uniqlo-outfit-02.jpg.asset.json";
import uniqloOutfit03 from "@/assets/uniqlo-outfit-03.jpg.asset.json";
import uniqloOutfit04 from "@/assets/uniqlo-outfit-04.jpg.asset.json";
import uniqloStyling01 from "@/assets/uniqlo-styling-01.mp4.asset.json";
import uniqloStyling02 from "@/assets/uniqlo-styling-02.mp4.asset.json";
import uniqloStyling03 from "@/assets/uniqlo-styling-03.mp4.asset.json";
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

  it("stores UNIQLO Style Creator as project 06 with three playable vertical videos and four outfit photographs", () => {
    const project = projects[5]!;
    expect(project).toMatchObject({
      id: "uniqlo-style-creator",
      category: "Fashion & Content Creation",
      mediaType: "Vertical video",
    });
    expect(project.media).toHaveLength(7);
    expect(project.media.every((item) => item.orientation === "portrait" && item.src?.startsWith("/__l5e/assets-v1/"))).toBe(true);
    const videos = project.media.filter((item) => item.kind === "video");
    const images = project.media.filter((item) => item.kind === "image");
    expect(videos.map((item) => item.src)).toEqual([uniqloStyling01.url, uniqloStyling02.url, uniqloStyling03.url]);
    expect(images.map((item) => item.src)).toEqual([uniqloOutfit01.url, uniqloOutfit02.url, uniqloOutfit03.url, uniqloOutfit04.url]);
    expect(images.every((item) => Boolean(item.caption))).toBe(true);
    expect(new Set(project.media.map((item) => item.src)).size).toBe(7);
    expect(project.media.every((item) => !item.performanceMetrics)).toBe(true);
    expect(project.contributions).toHaveLength(4);
  });
});
