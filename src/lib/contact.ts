export const contactConfig = {
  email: {
    label: "Email",
    value: "jefferino03@gmail.com",
    href: "mailto:jefferino03@gmail.com",
  },
  linkedIn: {
    label: "LinkedIn",
    value: "View LinkedIn profile",
    href: "https://www.linkedin.com/in/pang-jin-kai-a268aa310/",
  },
  resume: {
    label: "Résumé / CV",
    description: "A little more about my experience.",
    available: true,
    href: "/Jeff_Pang_CV.pdf",
    filename: "Jeff_Pang_CV.pdf",
  },
} as const;

/** Attributes every externally linked contact row carries. */
export const externalContactLinkProps = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
