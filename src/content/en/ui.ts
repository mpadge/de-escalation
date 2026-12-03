// Shared interface strings (navigation, footer, notices) for English.
// `de/ui.ts` must have the same shape (enforced by the `Ui` type).
export const ui = {
  siteName: "de-escalation",
  tagline: "Social simulation for research and policy.",
  skipToContent: "Skip to content",
  languageName: "English",
  switchLanguage: "Language",
  nav: {
    home: "Home",
    models: "Models",
    evidence: "Evidence",
    workWithUs: "Work with us",
    about: "About",
    contact: "Contact",
  },
  footer: {
    prototype: "Private prototype. Not for circulation.",
    impressum: "Impressum",
    privacy: "Privacy",
  },
  mainNav: "Main",
  homeLink: "de-escalation, home",
  germanStub: null as string | null,
};

export type Ui = typeof ui;
