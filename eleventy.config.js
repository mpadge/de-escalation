import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const md = markdownIt({ html: true, typographer: false });
// Shortcode output goes into Markdown pages, so keep it on one line: a blank
// line would end the HTML block and Markdown would mangle the rest.
const oneLine = (html) => html.replace(/\s*\n\s*/g, "");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export default function (eleventyConfig) {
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
  eleventyConfig.addPairedShortcode("placeholder", (content, id, label = "Placeholder") =>
    oneLine(
      `<span data-placeholder="${esc(id)}" class="rounded bg-placeholder-bg px-1 text-placeholder-fg">` +
        `<strong class="font-semibold">${esc(label)}:</strong> ${md.renderInline(content.trim())}</span>`,
    ),
  );

  // Card grid. {% cards %}{% card "Title", "/optional/link/" %}text{% endcard %}{% endcards %}
  eleventyConfig.addPairedShortcode("cards", (content) =>
    // Static class names only: Tailwind finds classes by scanning this file.
    oneLine(`<div class="mt-6 grid gap-4 md:grid-cols-2">${content}</div>`),
  );
  eleventyConfig.addPairedShortcode("card", (content, title, href) =>
    oneLine(
      `<article class="rounded border border-rule p-5"><h3 class="text-lg font-semibold">` +
        (href ? `<a href="${esc(href)}">${esc(title)}</a>` : esc(title)) +
        `</h3><div class="mt-2 space-y-2 text-muted">${md.render(content.trim())}</div></article>`,
    ),
  );

  // Status pill: how far a result or model can be trusted. {% status "simulated" %}
  // Colour is never the only cue: the word, a symbol and the border style differ.
  // Static class names only: Tailwind finds classes by scanning this file.
  const STATUS = {
    simulated: ["Simulated", "\u25c6", "border-solid bg-status-simulated-bg text-status-simulated-fg border-status-simulated-fg"],
    conceptual: ["Conceptual", "\u25cb", "border-dashed bg-status-conceptual-bg text-status-conceptual-fg border-status-conceptual-fg"],
    sourced: ["Sourced", "\u25aa", "border-dotted bg-status-sourced-bg text-status-sourced-fg border-status-sourced-fg"],
  };
  eleventyConfig.addShortcode("status", (name) => {
    if (!STATUS[name]) throw new Error(`status: unknown label "${name}"`);
    const [label, symbol, classes] = STATUS[name];
    return oneLine(
      `<span class="inline-block whitespace-nowrap rounded-full border-2 px-2 align-middle text-xs font-semibold uppercase tracking-wide ${classes}">` +
        `<span aria-hidden="true">${symbol}</span> ${label}</span>`,
    );
  });

  // Inline SVG diagram from src/_includes/diagrams/, with a caption. The SVG
  // carries its own <title> and <desc>. Inline, so it is encrypted with the page.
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
  // Why: encrypt.sh encrypts only HTML, so a separate image file would be
  // public. Inline, it is encrypted with the page text.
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
