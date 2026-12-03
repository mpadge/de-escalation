// Supported languages. `en` is the default and the only one with real text;
// `de` holds marked stubs until German text exists.
export const locales = ["en", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);
