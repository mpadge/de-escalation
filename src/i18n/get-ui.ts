import type { Locale } from "./config";
import { ui as en } from "@/content/en/ui";
import { ui as de } from "@/content/de/ui";

const uis = { en, de } satisfies Record<Locale, typeof en>;

export const getUi = (lang: Locale) => uis[lang];
