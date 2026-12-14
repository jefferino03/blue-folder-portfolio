import { describe, expect, it } from "vitest";
import { aboutDeskCamera, aboutDeskObjects, aboutDeskPaperClips, aboutDeskPenHolder, aboutInterests, aboutProfile } from "@/lib/about";

describe("About Me interests", () => {
  it("adds Fashion & Styling as the fifth interest without replacing the existing four", () => {
    expect(aboutInterests.map((interest) => interest.id)).toEqual([
      "filmmaking",
      "photography",
      "travel",
      "arts-crafts",
      "fashion-styling",
    ]);
    expect(aboutInterests[4]).toMatchObject({
      title: "Fashion & Styling",
      icon: "fashion",
    });
  });

  it("shows a real profile photograph instead of the coming-soon placeholder", () => {
    expect(aboutProfile.profilePhoto.src).toBe(
      "/__l5e/assets-v1/f43d633e-8bb8-41e9-b0e2-f34ac49a7945/about-profile-photo.jpg",
    );
    expect(aboutProfile.profilePhoto.alt).toContain("Jeff");
  });
});

describe("About Me desk photographs", () => {
  it("adds twelve colourful transparent paper clips without replacing the existing desk objects", () => {
    expect(aboutDeskPaperClips).toEqual({
      id: "colourful-paper-clips",
      label: "Twelve colourful metallic paper clips with a transparent background",
      src: "/__l5e/assets-v1/ced27abd-6823-4c90-ad8a-e7fe69571494/about-paper-clips.png",
    });
    expect(aboutDeskObjects).toHaveLength(3);
  });

  it("adds the transparent colourful pen holder without replacing the paper clips or other desk objects", () => {
    expect(aboutDeskPenHolder).toEqual({
      id: "colourful-pen-holder",
      label: "Circular charcoal mesh holder filled with colourful pens and markers",
      src: "/__l5e/assets-v1/9c10a575-8315-4ea7-979b-d062620bfa64/about-pen-holder.png",
    });
    expect(aboutDeskPaperClips.id).toBe("colourful-paper-clips");
    expect(aboutDeskObjects).toHaveLength(3);
  });

  it("adds the supplied Fujifilm camera without replacing the existing desk objects", () => {
    expect(aboutDeskCamera).toEqual({
      id: "fujifilm-camera",
      label: "Original silver and black Fujifilm camera cutout",
      src: "/__l5e/assets-v1/08ccb35c-82b9-4ffc-83ff-a26fc6e4f96f/about-fujifilm-camera-clean.png",
    });
  });

  it("uses transparent cutouts of the supplied objects, including the mechanical keyboard", () => {
    expect(aboutDeskObjects.map((object) => object.id)).toEqual(["crumpled-paper", "earphones", "keyboard"]);
    expect(aboutDeskObjects[0]?.src).toBe("/__l5e/assets-v1/cf8fff79-2b37-44ed-b8c6-b821c4258d2f/about-crumpled-paper.png");
    expect(aboutDeskObjects[1]?.src).toBe("/__l5e/assets-v1/643cc0cc-939f-456b-b876-2cbd3e56fde5/about-earphones.png");
    expect(aboutDeskObjects[2]?.src).toBe("/__l5e/assets-v1/0a547cc7-7a67-46aa-934e-120bb187241d/about-mechanical-keyboard.png");
  });
});

import { aboutToolkit } from "@/lib/about";
describe("About Me creative toolkit", () => {
  it("lists the five apps, ten skills and two languages", () => {
    expect(aboutToolkit.software).toHaveLength(5);
    expect(aboutToolkit.skills).toHaveLength(10);
    expect(aboutToolkit.languages.map((l) => l.name)).toEqual(["English", "Mandarin"]);
  });
});
