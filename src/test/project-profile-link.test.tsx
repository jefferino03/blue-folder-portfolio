import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProjectViewer } from "@/components/projects/ProjectViewer";
import { projects } from "@/lib/projects";

vi.mock("@/components/projects/ProjectMedia", () => ({ ProjectMedia: () => null }));

describe("TikTok profile handle in the project viewer", () => {
  const project = projects.find((item) => item.id === "tiktok-video");
  if (!project) throw new Error("TikTok project missing");

  it("renders the handle as a new-tab link with external-link security attributes", () => {
    render(
      <ProjectViewer
        project={project}
        open
        onOpenChange={() => {}}
        onExited={() => {}}
        returnFocus={() => {}}
      />,
    );
    const link = screen.getByRole("link", { name: "@jefferin0" });
    expect(link).toHaveAttribute("href", "https://www.tiktok.com/@jefferin0");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("places the handle beneath the heading and above the description and statistics", () => {
    render(
      <ProjectViewer
        project={project}
        open
        onOpenChange={() => {}}
        onExited={() => {}}
        returnFocus={() => {}}
      />,
    );
    const text = screen.getByRole("dialog").textContent ?? "";
    const handle = text.indexOf("@jefferin0");
    expect(handle).toBeGreaterThan(text.indexOf("FILE 02 / TikTok"));
    expect(handle).toBeLessThan(text.indexOf("In my free time"));
    expect(handle).toBeLessThan(text.indexOf("At a glance"));
  });
});
