import { describe, expect, it } from "vitest";
import { folderWindowOrigin } from "@/lib/experience-transition";

describe("Experience window extraction", () => {
  it("centres the compressed document on the selected folder rather than the viewport", () => {
    const origin = folderWindowOrigin(
      { left: 0, top: 600, width: 1200, height: 200 },
      { left: 72, top: 54, width: 1056, height: 792 },
    );
    expect(origin.x).toBe(0);
    expect(origin.y).toBe(210);
    expect(origin.scaleX).toBe(0.625);
    expect(origin.scaleY).toBeCloseTo(64 / 792);
  });

  it("uses each folder's own vertical origin for the reverse transition", () => {
    const window = { left: 8, top: 16, width: 384, height: 768 };
    const first = folderWindowOrigin({ left: 0, top: 260, width: 400, height: 204 }, window);
    const last = folderWindowOrigin({ left: 0, top: 692, width: 400, height: 204 }, window);
    expect(first.y).toBe(-80);
    expect(last.y).toBe(352);
    expect(last.y - first.y).toBe(432);
    expect(last.scaleX).toBeCloseTo(220 / 384);
  });
});