import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ExperienceArchive } from "@/components/experience/ExperienceArchive";

vi.mock("@/components/ArchiveHeader", () => ({ ArchiveHeader: () => null }));
vi.mock("@/components/experience/Media", () => ({ MediaGallery: () => null }));

describe("Experience document interaction stability", () => {
  it("opens only the first selected document when folder clicks repeat rapidly", async () => {
    render(<ExperienceArchive />);
    const other = screen.getByRole("button", { name: "Open Artdecor Design Studio" });
    fireEvent.click(screen.getByRole("button", { name: "Open Motul Asia Pacific" }));
    fireEvent.click(other);
    expect(screen.getAllByRole("dialog")).toHaveLength(1);
    expect(screen.getByRole("dialog")).toHaveAccessibleName("Motul Asia Pacific");
    fireEvent.click(screen.getByRole("button", { name: "Close document" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument(), { timeout: 2000 });
  });

  it("keeps the dialog mounted during retraction and returns focus to its source folder", async () => {
    render(<ExperienceArchive />);
    const source = screen.getByRole("button", { name: "Open Artdecor Design Studio" });
    fireEvent.click(source);
    fireEvent.click(screen.getByRole("button", { name: "Close document" }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument(), { timeout: 2000 });
    expect(source).toHaveFocus();
  });
});