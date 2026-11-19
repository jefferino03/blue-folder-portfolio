import { describe, expect, it } from "vitest";
import { contactConfig, externalContactLinkProps } from "@/lib/contact";

describe("Contact configuration", () => {
  it("opens Jeff's email address in the default mail application", () => {
    expect(contactConfig.email.href).toBe("mailto:jefferino03@gmail.com");
  });

  it("uses the supplied LinkedIn profile URL", () => {
    expect(contactConfig.linkedIn.href).toBe(
      "https://www.linkedin.com/in/pang-jin-kai-a268aa310/",
    );
  });

  it("opens external contact rows in a new tab without leaking the referrer", () => {
    expect(externalContactLinkProps.target).toBe("_blank");
    expect(externalContactLinkProps.rel.split(" ")).toEqual(
      expect.arrayContaining(["noopener", "noreferrer"]),
    );
  });

  it("keeps the résumé unavailable until a real file is supplied", () => {
    expect(contactConfig.resume.available).toBe(false);
    expect(contactConfig.resume).not.toHaveProperty("href");
  });
});
