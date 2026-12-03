import Link from "next/link";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/get-ui";

export function SiteFooter({ lang }: { lang: Locale }) {
  const ui = getUi(lang);
  return (
    <footer className="mt-12 border-t border-rule text-sm text-muted">
      <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-4 py-6">
        <p>{ui.footer.prototype}</p>
        <ul className="flex gap-5">
          <li>
            <Link href={`/${lang}/impressum/`}>{ui.footer.impressum}</Link>
          </li>
          <li>
            <Link href={`/${lang}/privacy/`}>{ui.footer.privacy}</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}
