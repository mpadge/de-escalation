import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Interface strings used inside shortcodes.
const UI = Object.fromEntries(
  ["en", "de"].map((l) => [l, JSON.parse(readFileSync(`src/_data/ui/${l}.json`, "utf8"))]),
);

const md = markdownIt({ html: true, typographer: false });
// Shortcode output goes into Markdown pages, so keep it on one line: a blank
// line would end the HTML block and Markdown would mangle the rest.
const oneLine = (html) => html.replace(/\s*\n\s*/g, "");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// SITE_MODE=public: the deployed version. Pages that are not ready for the
// public are not built, and placeholders are dropped. Unset = private preview.
const PUBLIC = process.env.SITE_MODE === "public";
const PRIVATE_ONLY_PAGES = ["about", "impressum"];

export default function (eleventyConfig) {
  if (PUBLIC) {
    for (const p of PRIVATE_ONLY_PAGES) {
      eleventyConfig.ignores.add(`src/${p}.md`);
      eleventyConfig.ignores.add(`src/de/${p}.md`);
    }
  }

  eleventyConfig.setLibrary("md", md);

  // Prefixes every root-relative href/src with `pathPrefix` (below). When a
  // custom domain replaces the /de-escalation/ path, only `pathPrefix` changes.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addGlobalData("layout", "layout.njk");
  eleventyConfig.addGlobalData("lang", "en");

  eleventyConfig.addPassthroughCopy({
    "src/assets/fonts": "assets/fonts",
    "src/favicon.ico": "favicon.ico",
  });

  // `/models/` <-> `/de/models/`. English (the default) has no prefix.
  eleventyConfig.addFilter("localeUrl", (url, lang) => {
    const rest = url.replace(/^\/de(?=\/|$)/, "") || "/";
    return lang === "en" ? rest : `/${lang}${rest}`;
  });

  // Visible marker for text that is not final. Every id must be listed in
  // PLACEHOLDERS.md.  {% placeholder "id", "Label" %}text{% endplaceholder %}
  // In public mode it outputs nothing.
  eleventyConfig.addPairedShortcode("placeholder", (content, id, label = "Placeholder") =>
    PUBLIC ? "" : oneLine(
      `<span data-placeholder="${esc(id)}" class="rounded bg-placeholder-bg px-1 text-placeholder-fg">` +
        `<strong class="font-semibold">${esc(label)}:</strong> ${md.renderInline(content.trim())}</span>`,
    ),
  );

  // Card grid. {% cards %}{% card "Title", "/optional/link/" %}text{% endcard %}{% endcards %}
  eleventyConfig.addPairedShortcode("cards", (content) =>
    // Static class names only: Tailwind finds classes by scanning this file.
    oneLine(`<div class="mt-6 grid gap-4 md:grid-cols-2">${content}</div>`),
  );
  // With a link, the whole card is clickable (the link's ::after covers the card).
  eleventyConfig.addPairedShortcode("card", function (content, title, href) {
    return oneLine(
      `<article class="rounded border border-rule p-5${href ? " relative focus-within:outline focus-within:outline-2 focus-within:outline-accent" : ""}">` +
        `<h3 class="text-lg font-semibold">` +
        (href
          ? /^https?:/.test(href)
            ? // External: new tab, no opener or referrer; screen readers are told.
              `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="after:absolute after:inset-0">${esc(title)}<span class="sr-only"> (${esc(UI[this.page?.url?.startsWith("/de/") ? "de" : "en"].newTab)})</span></a>`
            : `<a href="${esc(href)}" class="after:absolute after:inset-0">${esc(title)}</a>`
          : esc(title)) +
        `</h3><div class="mt-2 space-y-2 text-muted">${md.render(content.trim())}</div></article>`,
    );
  });

  // Status pill: how far a result or model can be trusted. The wording lives in
  // src/_data/status.json (label, symbol, meaning). Colour is never the only
  // cue: the word, a symbol and the border style differ.
  //   {% status "simulated" %}          pill with an explanatory panel
  //   {% status "simulated", "plain" %} pill only (used in the legend)
  // Static class names only: Tailwind finds classes by scanning this file.
  const STATUS = JSON.parse(readFileSync("src/_data/status.json", "utf8")); // { en: {...}, de: {...} }
  const STATUS_CLASSES = {
    simulated: "border-solid bg-status-simulated-bg text-status-simulated-fg border-status-simulated-fg",
    conceptual: "border-dashed bg-status-conceptual-bg text-status-conceptual-fg border-status-conceptual-fg",
    sourced: "border-dotted bg-status-sourced-bg text-status-sourced-fg border-status-sourced-fg",
  };
  const PILL = "rounded-full border-2 px-2 py-0.5 align-middle text-xs font-semibold uppercase tracking-wide whitespace-nowrap";
  const statusCount = new Map(); // ids must be unique per page
  eleventyConfig.on("eleventy.before", () => statusCount.clear());
  eleventyConfig.addShortcode("status", function (name, mode) {
    const url = this.page?.url ?? "";
    const L = url.startsWith("/de/") ? "de" : "en";
    const st = STATUS[L][name];
    if (!st) throw new Error(`status: unknown label "${name}"`);
    const inner = `<span aria-hidden="true">${st.symbol}</span> ${esc(st.label)}`;
    if (mode === "plain") {
      return `<span class="inline-block ${PILL} ${STATUS_CLASSES[name]}">${inner}</span>`;
    }
    const n = (statusCount.get(url) ?? 0) + 1;
    statusCount.set(url, n);
    const id = `status-${name}-${n}`;
    const lang = L === "de" ? "/de" : "";
    const more = /\/evidence\/$/.test(url)
      ? ""
      : ` <a href="${lang}/evidence/#labels">${esc(UI[L].allLabels)}</a>`;
    return oneLine(
      `<span class="status-wrap">` +
        `<button type="button" class="${PILL} ${STATUS_CLASSES[name]} cursor-pointer" ` +
        `aria-expanded="false" aria-controls="${id}" aria-describedby="${id}">${inner}</button>` +
        `<span id="${id}" class="status-panel"><span class="status-panel-box">` +
        `<strong>${esc(st.label)}.</strong> ${esc(st.meaning)}${more}</span></span></span>`,
    );
  });

  // Inline SVG diagram from src/_includes/diagrams/, with a caption. The SVG
  // carries its own <title> and <desc>.
  // {% diagram "model-a", "Caption" %}
  eleventyConfig.addShortcode("diagram", (name, caption) => {
    const svg = readFileSync(join("src/_includes/diagrams", `${name}.svg`), "utf8")
      .replace("<svg ", '<svg class="h-auto w-full" ');
    return oneLine(
      `<figure class="mt-6 max-w-3xl">${svg}` +
        `<figcaption class="mt-2 text-sm text-muted">${md.renderInline(caption)}</figcaption></figure>`,
    );
  });

  // Figure from src/assets/figures/, embedded in the page as a data URI.
  // Why: no separate image request; the figure travels with the page.
  // {% figure "file.png", "Alt text", "Caption" %}
  eleventyConfig.addShortcode("figure", (file, alt, caption) => {
    const buf = readFileSync(join("src/assets/figures", file));
    if (buf.toString("ascii", 1, 4) !== "PNG") throw new Error(`figure: ${file} is not a PNG`);
    const [w, h] = [buf.readUInt32BE(16), buf.readUInt32BE(20)];
    return oneLine(
      `<figure class="mt-6"><img src="data:image/png;base64,${buf.toString("base64")}" ` +
        `width="${w}" height="${h}" alt="${esc(alt)}" class="h-auto w-full max-w-3xl rounded border border-rule">` +
        `<figcaption class="mt-2 max-w-3xl text-sm text-muted">${md.renderInline(caption)}</figcaption></figure>`,
    );
  });

  // Reference link to a DOI (or a full https URL). No referrer is sent.
  // {% doi "10.1002/cl2.1174" %}Wolfowicz et al. (2021){% enddoi %}
  eleventyConfig.addPairedShortcode("doi", (content, id) =>
    oneLine(
      `<a href="${esc(/^https:/.test(id) ? id : `https://doi.org/${id}`)}" rel="noopener noreferrer">` +
        `${md.renderInline(content.trim())}</a>`,
    ),
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix: "/de-escalation/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
