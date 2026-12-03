import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Placeholder } from "@/components/placeholder";
import type { PageProps } from "../../pages";

export const title = "Work with us";

export function Body({ lang }: PageProps) {
  return (
    <PageShell title="Work with us">
      <h2>A fixed-price study</h2>
      <p>
        Our main offer is one study, delivered at a fixed price agreed before
        work starts. You receive a <strong>hand-over synthesis</strong> and a{" "}
        <strong>report</strong>.
      </p>
      <p>
        <Placeholder id="work-stages">
          Draft stages, to be confirmed: framing the question, building the
          model, running and analysing simulations, hand-over.
        </Placeholder>
      </p>
      <p>
        <Placeholder id="work-scope-price">
          Scope and price are set per study. There is no price list yet.
        </Placeholder>
      </p>

      <h2 id="bid">In your bid</h2>
      <p>
        If you are writing a funding proposal, we can be named as a partner for
        a work-package-sized study. A fixed price gives you a cost line you can
        state in advance.
      </p>
      <p>
        <Placeholder id="work-bid">
          Draft. What we need from you (the question, available data, timeline,
          funder rules) and what we provide, to be written with the partner.
        </Placeholder>
      </p>
      <p>
        <Placeholder id="work-partner-kit">
          A one-page partner kit with ready-to-paste proposal text will go
          here. Not written yet.
        </Placeholder>
      </p>

      <h2>Get in touch</h2>
      <p>
        See the <Link href={`/${lang}/contact/`}>contact page</Link>.
      </p>
    </PageShell>
  );
}
