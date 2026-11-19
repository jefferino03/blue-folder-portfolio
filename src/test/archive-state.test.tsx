import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { ArchiveProvider, useArchive } from "@/components/ArchiveContext";

function Harness() {
  const { open, setOpen } = useArchive();
  return (
    <>
      <output aria-label="Archive state">{open ? "open" : "closed"}</output>
      <button type="button" onClick={() => setOpen(!open)}>Toggle archive</button>
    </>
  );
}

describe("Archive open state", () => {
  beforeEach(() => window.sessionStorage.clear());

  it("starts closed in a fresh browsing session", () => {
    render(<ArchiveProvider><Harness /></ArchiveProvider>);
    expect(screen.getByLabelText("Archive state")).toHaveTextContent("closed");
  });

  it("stores deliberate opening and closing for the current session", () => {
    render(<ArchiveProvider><Harness /></ArchiveProvider>);
    const toggle = screen.getByRole("button", { name: "Toggle archive" });

    fireEvent.click(toggle);
    expect(screen.getByLabelText("Archive state")).toHaveTextContent("open");
    expect(window.sessionStorage.getItem("jeff.archive.open")).toBe("true");

    fireEvent.click(toggle);
    expect(screen.getByLabelText("Archive state")).toHaveTextContent("closed");
    expect(window.sessionStorage.getItem("jeff.archive.open")).toBe("false");
  });

  it("restores an open archive immediately when remounted in the same session", () => {
    window.sessionStorage.setItem("jeff.archive.open", "true");
    render(<ArchiveProvider><Harness /></ArchiveProvider>);
    expect(screen.getByLabelText("Archive state")).toHaveTextContent("open");
  });
});
