import { describe, expect, it } from "vitest";
import { aboutInterests, aboutProfile } from "@/lib/about";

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

import { aboutToolkit } from "@/lib/about";
describe("About Me creative toolkit", () => {
  it("lists the five apps, ten skills and two languages", () => {
    expect(aboutToolkit.software).toHaveLength(5);
    expect(aboutToolkit.skills).toHaveLength(10);
    expect(aboutToolkit.languages.map((l) => l.name)).toEqual(["English", "Mandarin"]);
  });
});
