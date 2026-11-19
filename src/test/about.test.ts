import { describe, expect, it } from "vitest";
import { aboutInterests } from "@/lib/about";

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
});
