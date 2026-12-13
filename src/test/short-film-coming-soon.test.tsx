import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProjectViewer } from "@/components/projects/ProjectViewer";
import { projects } from "@/lib/projects";

vi.mock("@/components/projects/ProjectMedia", () => ({ ProjectMedia: () => null }));

function renderViewer(id: string) {
  const project = projects.find((item) => item.id === id);
  if (!project) throw new Error(`Missing project: ${id}`);
  return render(
    <ProjectViewer
      project={project}
      open
      onOpenChange={() => {}}
      onExited={() => {}}
      returnFocus={() => {}}
    />,
  );
}

describe("Short Film coming soon popup", () => {
  it("marks only the Short Film record as coming soon", () => {
    expect(projects.find((item) => item.id === "short-film")?.comingSoon).toBe(true);
    expect(projects.filter((item) => item.comingSoon).map((item) => item.id)).toEqual(["short-film"]);
  });

  it("shows only Coming Soon. in the popup", () => {
    renderViewer("short-film");
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toContain("Coming Soon.");
    expect(dialog.querySelectorAll("p.font-serif")).toHaveLength(1);
    expect(dialog.textContent).not.toContain("Temporary");
    expect(dialog.textContent).not.toContain("placeholder");
    expect(dialog.textContent).not.toContain("Creative process");
    expect(dialog.textContent).not.toContain("16:9");
  });

  it("leaves the other project viewers untouched", () => {
    renderViewer("tiktok-video");
    const dialog = screen.getByRole("dialog");
    expect(dialog.textContent).toContain("At a glance");
    expect(dialog.textContent).not.toContain("Coming Soon.");
  });
});
