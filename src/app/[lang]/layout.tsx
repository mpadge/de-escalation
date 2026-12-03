import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFrame } from "@/components/site-frame";
import { hasLocale, locales } from "@/i18n/config";
import { getUi } from "@/i18n/get-ui";
import "../globals.css";

// Static export: every language is pre-rendered at build time.
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const ui = getUi(lang);
  return {
    title: { default: ui.siteName, template: `%s | ${ui.siteName}` },
    description: ui.tagline,
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <SiteFrame lang={lang}>{children}</SiteFrame>;
}
