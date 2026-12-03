import type { Metadata } from "next";
import "../globals.css";
import { SiteFrame } from "@/components/site-frame";
import { defaultLocale } from "@/i18n/config";
import { getUi } from "@/i18n/get-ui";

const ui = getUi(defaultLocale);
export const metadata: Metadata = {
  title: ui.siteName,
  description: ui.tagline,
};

// `/` is the default language (English). A static export cannot detect the
// visitor's language; IP- or header-based defaults would need a host feature
// and can be added later.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return <SiteFrame lang={defaultLocale}>{children}</SiteFrame>;
}
