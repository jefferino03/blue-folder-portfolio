import { act, createEvent, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectsArchive } from "@/components/projects/ProjectsArchive";

vi.mock("@/components/ArchiveHeader", () => ({ ArchiveHeader: () => null }));

const hover = (element: HTMLElement) => {
  const event = createEvent.pointerOver(element);
  Object.defineProperty(event, "pointerType", { value: "mouse" });
  fireEvent(element, event);
};

describe("Projects entrance", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("starts closed, features School Projects, and ignores hover until the cursor moves", () => {
    render(<ProjectsArchive />);
    expect(screen.queryByRole("button", { name: /^Open .* project$/ })).toBeNull();

    const zines = screen.getByRole("button", { name: "Reveal Zines publication" });
    hover(zines);
    act(() => vi.advanceTimersByTime(200));
    expect(screen.getByRole("button", { name: "Open School Projects project" })).toBeInTheDocument();

    hover(zines);
    act(() => vi.advanceTimersByTime(700));
    hover(zines);
    expect(screen.getByRole("button", { name: "Open School Projects project" })).toBeInTheDocument();

    fireEvent.pointerMove(window);
    hover(zines);
    expect(screen.getByRole("button", { name: "Open Zines project" })).toBeInTheDocument();
  });
});
