import { notFound } from "next/navigation";
import { getPage } from "@/content/pages";
import { hasLocale } from "@/i18n/config";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { Body } = getPage(lang, "home");
  return <Body lang={lang} />;
}
