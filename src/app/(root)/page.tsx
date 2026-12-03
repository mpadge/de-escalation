import { getPage } from "@/content/pages";
import { defaultLocale } from "@/i18n/config";

export default function Page() {
  const { Body } = getPage(defaultLocale, "home");
  return <Body lang={defaultLocale} />;
}
