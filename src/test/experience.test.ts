import { describe, expect, it } from "vitest";
import { experiences } from "@/lib/experience";

const artdecor = experiences.find((record) => record.id === "artdecor")!;
const selectedWork = artdecor.sections.find((section) => section.title === "Selected Work")!;

describe("Artdecor Design Studio record", () => {
  it("embeds the uploaded campaign video and interior photograph", () => {
    const video = selectedWork.media!.find((item) => item.kind === "video")!;
    const photo = selectedWork.media!.find((item) => item.label === "Interior design campaign photograph")!;

    expect(video.src).toBe("/__l5e/assets-v1/66ad437d-a291-4771-8d7a-561b87680a1d/artdecor-tiktok-campaign-video.mp4");
    expect(video.orientation).toBe("portrait");
    expect(video.label).toBe("TikTok campaign video");

    expect(photo.src).toBe("/__l5e/assets-v1/109c9674-efc2-4e00-8168-1ee7d0e22b05/artdecor-interior-design-photograph.jpg");
    expect(photo.orientation).toBe("portrait");

    expect(new Set([video.src, photo.src]).size).toBe(2);
    expect([video.caption, photo.caption].every(Boolean)).toBe(true);
  });

  it("shows only supplied media, with no coming-soon placeholders left", () => {
    expect(selectedWork.media!.map((item) => item.label)).toEqual([
      "TikTok campaign video",
      "Interior design campaign photograph",
      "Artdecor team photograph in the uniform I designed",
    ]);
    expect(selectedWork.media!.every((item) => Boolean(item.src))).toBe(true);
  });
});

describe("Artdecor Design Studio uniform photograph", () => {
  it("shows the supplied team photograph below the selected work with the wall cropped off the top", () => {
    const photo = selectedWork.media!.at(-1)!;

    expect(photo.kind).toBe("image");
    expect(photo.src).toBe("/__l5e/assets-v1/18828164-42bc-42ea-bc48-b3048e415887/artdecor-team-photograph.jpg");
    expect(photo.aspect).toBe("aspect-[600/245]");
    expect(photo.fullWidth).toBe(true);
    expect(Boolean(photo.caption)).toBe(true);
    expect(artdecor.introMedia).toBeUndefined();
  });
});

const motul = experiences.find((record) => record.id === "motul")!;

describe("Motul Asia Pacific record", () => {
  it("keeps the two requested sections out of the Regional Employer Branding folder", () => {
    expect(motul.sections.map((section) => section.title)).not.toContain("Life@Motul");
    expect(motul.sections.map((section) => section.title)).not.toContain("Employee Onboarding");
    expect(motul.sections.map((section) => section.title)).not.toContain("Motul Values");
  });

  it("keeps the remaining Motul sections in order", () => {
    expect(motul.sections.map((section) => section.title)).toEqual([
      "Motul Most Promising Programme 2026",
      "MMP Case Challenge — Winning Team",
      "Behind the Wheel",
      "Regional Employer Branding",
    ]);
  });
});

describe("Motul Most Promising Programme 2026 section", () => {
  const mmp = motul.sections.find((section) => section.title === "Motul Most Promising Programme 2026")!;

  it("shows the supplied title card as the recap video thumbnail", () => {
    const video = mmp.media!.find((item) => item.kind === "video")!;

    expect(video.poster).toBe("/__l5e/assets-v1/2a824306-ad14-49a8-9c48-fef2030d0b6b/mmp-2026-video-thumbnail.png");
    expect(video.src).toBe("/__l5e/assets-v1/5a34a2ed-f675-4586-a207-1c0a6224b85c/mmp-2026-final-video.mp4");
    expect(video.kind).toBe("video");
  });
});

describe("Motul Regional Employer Branding section", () => {
  const regional = motul.sections.find((section) => section.title === "Regional Employer Branding")!;

  it("shows the supplied LinkedIn post screenshot linked to the company page", () => {
    const item = regional.media![0]!;
    expect(item.kind).toBe("image");
    expect(item.src).toBe("/__l5e/assets-v1/7debb518-59c9-44e3-a5ed-481f97839326/motul-aima-linkedin-post.png");
    expect(item.href).toBe("https://www.linkedin.com/company/motul-aima/posts/");
    expect(item.hrefLabel).toBe("View the original post on LinkedIn");
    expect(Boolean(item.caption)).toBe(true);
    expect(regional.media!.some((media) => media.label.includes("Coming Soon"))).toBe(false);
  });

  it("shows both LinkedIn post screenshots side by side, each linked to the company page", () => {
    const [first, second] = regional.media!;

    expect(regional.media).toHaveLength(2);
    expect(second!.kind).toBe("image");
    expect(second!.src).toBe("/__l5e/assets-v1/1a41d639-1058-419e-9190-1f42dcf551b0/motul-aima-coaching-mentoring-linkedin-post.png");
    expect(second!.href).toBe("https://www.linkedin.com/company/motul-aima/posts/");
    expect(second!.hrefLabel).toBe("View the original post on LinkedIn");
    expect(Boolean(second!.caption)).toBe(true);

    expect(first!.href).toBe(second!.href);
    expect(new Set(regional.media!.map((item) => item.src)).size).toBe(2);
    expect(new Set(regional.media!.map((item) => item.label)).size).toBe(2);
    expect(regional.media!.every((item) => item.orientation === "portrait" && Boolean(item.aspect))).toBe(true);
  });
});

const hogarth = experiences.find((record) => record.id === "hogarth")!;
const hogarthWork = hogarth.sections.find((section) => section.title === "Selected Work")!;

describe("Hogarth / L'Oréal record", () => {
  it("shows only the three supplied campaign videos in Selected Work", () => {
    expect(hogarthWork.media!.map((item) => item.label)).toEqual([
      "Maybelline campaign video",
      "Garnier campaign video",
      "Singtel campaign video",
    ]);
    expect(hogarthWork.media!.every((item) => item.kind === "video" && item.orientation === "portrait" && item.src?.startsWith("/__l5e/assets-v1/"))).toBe(true);
    expect(new Set(hogarthWork.media!.map((item) => item.src)).size).toBe(3);
    expect(hogarthWork.media!.every((item) => Boolean(item.caption))).toBe(true);
  });

  it("shows the supplied group photograph between the introduction and Selected Contributions", () => {
    const photo = hogarth.introMedia![0]!;

    expect(hogarth.introMedia).toHaveLength(1);
    expect(photo.kind).toBe("image");
    expect(photo.src).toBe("/__l5e/assets-v1/c66ea5cd-6ad4-42a7-b5ff-433e2847366f/hogarth-group-photograph.jpg");
    expect(photo.aspect).toBe("aspect-[1565/1043]");
    expect(hogarth.sections[0]!.title).toBe("Selected Contributions");
  });
});
