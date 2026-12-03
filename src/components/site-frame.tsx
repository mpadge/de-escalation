import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/get-ui";
import { geistSans } from "./fonts";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

// The whole html document for a language. Used by the `/[lang]` layout and by
// the `/` layout (English), so both look identical.
export function SiteFrame({
  lang,
  children,
}: {
  lang: Locale;
  children: React.ReactNode;
}) {
  const ui = getUi(lang);
  return (
    <html lang={lang} className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-white focus:p-2"
        >
          {ui.skipToContent}
        </a>
        <SiteHeader lang={lang} />
        <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
          {children}
        </main>
        <SiteFooter lang={lang} />
      </body>
    </html>
  );
}
