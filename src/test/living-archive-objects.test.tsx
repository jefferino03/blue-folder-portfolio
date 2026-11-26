import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ArchiveProvider } from "@/components/ArchiveContext";
import { LivingArchiveObjects } from "@/components/LivingArchiveObjects";
import capcutMark from "@/assets/capcut-mark.png.asset.json";

describe("Homepage software marks", () => {
  it("renders the supplied CapCut icon instead of the labelled placeholder", () => {
    const { container } = render(
      <ArchiveProvider>
        <LivingArchiveObjects />
      </ArchiveProvider>,
    );

    const icon = container.querySelector(".living-tool-capcut .living-software-icon img");
    expect(icon?.getAttribute("src")).toBe(capcutMark.url);
    expect(capcutMark.url).toMatch(/^\/__l5e\/assets-v1\//);
    expect(container.textContent).not.toContain("Icon pending");
    expect(container.textContent).not.toContain("Photo Coming Soon");
  });
});
