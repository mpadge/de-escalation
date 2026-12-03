import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/get-ui";
import { LanguageSwitch } from "./language-switch";
import { MainNav } from "./main-nav";

export function SiteHeader({ lang }: { lang: Locale }) {
  const ui = getUi(lang);
  const items = [
    { href: "", label: ui.nav.home },
    { href: "/models", label: ui.nav.models },
    { href: "/evidence", label: ui.nav.evidence },
    { href: "/work-with-us", label: ui.nav.workWithUs },
    { href: "/about", label: ui.nav.about },
    { href: "/contact", label: ui.nav.contact },
  ];
  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4">
        <Link
          href={`/${lang}/`}
          aria-label={ui.homeLink}
          className="text-lg font-semibold no-underline"
        >
          {ui.siteName}
        </Link>
        <MainNav lang={lang} label={ui.mainNav} items={items} />
        <LanguageSwitch
          current={lang}
          label={ui.switchLanguage}
          names={{ en: getUi("en").languageName, de: getUi("de").languageName }}
        />
      </div>
    </header>
  );
}
