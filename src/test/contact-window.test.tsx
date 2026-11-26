import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { ContactProvider, useContact } from "@/components/contact/ContactContext";
import { ContactWindow } from "@/components/contact/ContactWindow";
import { contactConfig } from "@/lib/contact";

function Harness() {
  const { openContact } = useContact();

  return (
    <>
      <button type="button" onClick={(event) => openContact(event.currentTarget)}>
        Open contact
      </button>
      <ContactWindow />
    </>
  );
}

function openWindow() {
  render(
    <ContactProvider>
      <Harness />
    </ContactProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Open contact" }));
}

describe("Contact window rows", () => {
  it("makes the whole LinkedIn row a new-tab link to the profile", () => {
    openWindow();

    const row = screen.getByRole("link", { name: /LinkedIn/i });

    expect(row.getAttribute("href")).toBe(contactConfig.linkedIn.href);
    expect(row.getAttribute("target")).toBe("_blank");
    expect(row.getAttribute("rel")).toContain("noopener");
    expect(row.getAttribute("rel")).toContain("noreferrer");
  });

  it("keeps the email row a mail link and downloads the supplied résumé", () => {
    openWindow();

    const email = screen.getByRole("link", { name: /Email/i });
    expect(email.getAttribute("href")).toBe("mailto:jefferino03@gmail.com");
    expect(email.getAttribute("target")).toBeNull();

    const download = screen.getByRole("link", { name: "Download CV" });
    expect(download.getAttribute("href")).toBe("/Jeff_Pang_CV.pdf");
    expect(download.getAttribute("download")).toBe("Jeff_Pang_CV.pdf");
    expect(screen.getByRole("button", { name: "View Résumé" })).toBeEnabled();
  });
});
