import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage } from "@/content/pages";
import { hasLocale } from "@/i18n/config";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getPage(lang, "work-with-us").title } : {};
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const { Body } = getPage(lang, "work-with-us");
  return <Body lang={lang} />;
}
