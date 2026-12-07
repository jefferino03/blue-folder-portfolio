import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { PublicationArchive } from "@/components/projects/PublicationArchive";
import uniqloLogo from "@/assets/uniqlo-logo.png.asset.json";
import { projects, type ProjectRecord } from "@/lib/projects";

function BookshelfHarness() {
  const [active, setActive] = useState(0);
  const [opened, setOpened] = useState<string | null>(null);
  const open = (project: ProjectRecord) => setOpened(project.id);

  return (
    <>
      <PublicationArchive
        projects={projects}
        active={active}
        selectedId={undefined}
        busy={false}
        onActiveChange={setActive}
        onOpen={open}
      />
      <output data-testid="opened-project">{opened}</output>
    </>
  );
}

describe("Projects direct bookshelf interaction", () => {
  it("reveals and opens UNIQLO directly without visiting the preceding projects", () => {
    render(<BookshelfHarness />);
    const uniqlo = screen.getByRole("button", { name: "Reveal UNIQLO Style Creator publication" });

    const hover = createEvent.pointerOver(uniqlo);
    Object.defineProperty(hover, "pointerType", { value: "mouse" });
    fireEvent(uniqlo, hover);

    expect(screen.getByRole("button", { name: "Open UNIQLO Style Creator project" })).toHaveAttribute(
      "aria-current",
      "true",
    );
    expect(screen.getByRole("button", { name: "Reveal Short Film publication" })).toBeInTheDocument();

    fireEvent.click(uniqlo);
    expect(screen.getByTestId("opened-project")).toHaveTextContent("uniqlo-style-creator");
  });

  it("uses the first touch tap to reveal and the second to open", () => {
    render(<BookshelfHarness />);
    const photography = screen.getByRole("button", { name: "Reveal Photography publication" });

    fireEvent.pointerEnter(photography, { pointerType: "touch" });
    fireEvent.pointerDown(photography, { pointerType: "touch" });
    fireEvent.focus(photography);
    fireEvent.click(photography);
    expect(screen.getByTestId("opened-project")).toBeEmptyDOMElement();
    expect(screen.getByRole("button", { name: "Open Photography project" })).toHaveAttribute(
      "aria-current",
      "true",
    );

    fireEvent.pointerDown(photography, { pointerType: "touch" });
    fireEvent.click(photography);
    expect(screen.getByTestId("opened-project")).toHaveTextContent("photography");
  });

  it("reveals the directly focused book for keyboard use", () => {
    render(<BookshelfHarness />);
    const design = screen.getByRole("button", { name: "Reveal School Projects publication" });

    act(() => design.focus());

    expect(screen.getByRole("button", { name: "Open School Projects project" })).toHaveFocus();
    expect(screen.getByRole("button", { name: "Reveal Zines publication" })).toBeInTheDocument();
  });

  it("shows the supplied UNIQLO logo on the UNIQLO cover and drawn marks elsewhere", () => {
    const { container } = render(<BookshelfHarness />);
    const logo = container.querySelector(
      '[data-publication-id="project-uniqlo"] img.publication-cover-logo',
    );
    expect(logo?.getAttribute("src")).toBe(uniqloLogo.url);
    expect(
      container.querySelectorAll('[data-publication-id="project-photography"] img.publication-cover-logo'),
    ).toHaveLength(0);
  });

  it("turns the selected cover forward and returns the previous book to its own resting angle", () => {
    const { container } = render(<BookshelfHarness />);
    const turn = (id: string) => {
      const book = container.querySelector(`[data-publication-id="${id}"]`);
      expect(book).not.toBeNull();
      return (book as HTMLElement).style.getPropertyValue("--book-turn");
    };
    expect(turn("project-short-film")).toBe("0deg");
    expect(turn("project-tiktok")).toBe("85deg");

    const tiktok = screen.getByRole("button", { name: "Reveal TikTok publication" });
    const hover = createEvent.pointerOver(tiktok);
    Object.defineProperty(hover, "pointerType", { value: "mouse" });
    fireEvent(tiktok, hover);
    expect(turn("project-short-film")).toBe("82deg");
    expect(turn("project-tiktok")).toBe("0deg");
  });
});
