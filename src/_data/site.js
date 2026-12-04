// Languages and navigation. `en` is the default (served at `/`); `de` is
// served under `/de/`. Labels live in _data/ui/<lang>.json.
export default {
  locales: ["en", "de"],
  defaultLocale: "en",
  nav: [
    { key: "home", path: "/" },
    { key: "models", path: "/models/" },
    { key: "evidence", path: "/evidence/" },
    { key: "workWithUs", path: "/work-with-us/" },
    { key: "about", path: "/about/" },
    { key: "contact", path: "/contact/" },
  ],
};
