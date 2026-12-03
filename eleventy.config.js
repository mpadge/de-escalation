import { HtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";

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
    "site/assets/fonts": "assets/fonts",
    "site/favicon.ico": "favicon.ico",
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

  return {
    dir: { input: "site", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix: "/de-escalation/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
