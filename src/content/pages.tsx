import type { ComponentType } from "react";
import type { Locale } from "@/i18n/config";
import { getUi } from "@/i18n/get-ui";
import { PageShell } from "@/components/page-shell";
import { Placeholder } from "@/components/placeholder";
import * as home from "./en/pages/home";
import * as models from "./en/pages/models";
import * as evidence from "./en/pages/evidence";
import * as workWithUs from "./en/pages/work-with-us";
import * as about from "./en/pages/about";
import * as contact from "./en/pages/contact";
import * as impressum from "./en/pages/impressum";
import * as privacy from "./en/pages/privacy";

export type PageProps = { lang: Locale };
export type PageSlug =
  | "home"
  | "models"
  | "evidence"
  | "work-with-us"
  | "about"
  | "contact"
  | "impressum"
  | "privacy";

type PageModule = { title: string; Body: ComponentType<PageProps> };

const en: Record<PageSlug, PageModule> = {
  home,
  models,
  evidence,
  "work-with-us": workWithUs,
  about,
  contact,
  impressum,
  privacy,
};

const deTitles: Record<PageSlug, string> = (() => {
  const ui = getUi("de");
  return {
    home: ui.siteName,
    models: ui.nav.models,
    evidence: ui.nav.evidence,
    "work-with-us": ui.nav.workWithUs,
    about: ui.nav.about,
    contact: ui.nav.contact,
    impressum: ui.footer.impressum,
    privacy: ui.footer.privacy,
  };
})();

// German: stubs only, until German text exists. One shared stub per page.
function deStub(slug: PageSlug): PageModule {
  const title = deTitles[slug];
  return {
    title,
    Body: function DeStub() {
      const ui = getUi("de");
      return (
        <PageShell title={title}>
          <p>
            <Placeholder id="de-stub" label="Platzhalter">
              {ui.germanStub}
            </Placeholder>
          </p>
        </PageShell>
      );
    },
  };
}

export function getPage(lang: Locale, slug: PageSlug): PageModule {
  return lang === "en" ? en[slug] : deStub(slug);
}
