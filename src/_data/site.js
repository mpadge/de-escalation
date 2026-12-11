// Languages and navigation. `en` is the default (served at `/`); `de` is
// served under `/de/`. Labels live in _data/ui/<lang>.json.
//
// SITE_MODE=public builds the deployed version: no placeholders, and no
// contact, impressum or privacy pages (see eleventy.config.js). Unset = the
// private preview. Nav entries with `privateOnly` are hidden in public mode.
const isPublic = process.env.SITE_MODE === "public";

export default {
  public: isPublic,
  locales: ["en", "de"],
  defaultLocale: "en",
  nav: [
    { key: "home", path: "/" },
    { key: "models", path: "/models/" },
    { key: "evidence", path: "/evidence/" },
    { key: "workWithUs", path: "/work-with-us/" },
    { key: "about", path: "/about/", privateOnly: true },
    { key: "contact", path: "/contact/" },
  ].filter((item) => !(isPublic && item.privateOnly)),
};
