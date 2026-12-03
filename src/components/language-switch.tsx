"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/i18n/config";

// Links to the same page in the other language. Plain links: works without
// JavaScript once the page is loaded, and by keyboard.
export function LanguageSwitch({
  current,
  label,
  names,
}: {
  current: Locale;
  label: string;
  names: Record<Locale, string>;
}) {
  const pathname = usePathname();
  const rest = pathname.replace(new RegExp(`^/${current}(?=/|$)`), "") || "/";

  return (
    <nav aria-label={label}>
      <ul className="flex gap-3">
        {locales.map((l) => (
          <li key={l}>
            {l === current ? (
              <span
                aria-current="true"
                aria-label={names[l]}
                lang={l}
                className="font-semibold"
              >
                {l.toUpperCase()}
              </span>
            ) : (
              <Link
                href={`/${l}${rest}`}
                aria-label={names[l]}
                lang={l}
                hrefLang={l}
                className="underline"
              >
                {l.toUpperCase()}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
