"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

export type NavItem = { href: string; label: string };

// Wraps onto several lines on narrow screens instead of hiding behind a menu
// button, so it works by keyboard and without scripting tricks.
export function MainNav({
  lang,
  label,
  items,
}: {
  lang: Locale;
  label: string;
  items: NavItem[];
}) {
  // `/` is the English home page, so treat it as `/en/`.
  const raw = usePathname();
  const pathname = raw === "/" ? `/${lang}/` : raw;
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-x-5 gap-y-1">
        {items.map(({ href, label: text }) => {
          const full = `/${lang}${href}`;
          const current =
            href === "" ? pathname === `${full}/` : pathname.startsWith(`${full}/`);
          return (
            <li key={href}>
              <Link
                href={`${full}/`}
                aria-current={current ? "page" : undefined}
                className={current ? "font-semibold underline" : "no-underline hover:underline"}
              >
                {text}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
