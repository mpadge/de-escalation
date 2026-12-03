import { PageShell } from "@/components/page-shell";
import { Placeholder } from "@/components/placeholder";

export const title = "About";

export function Body() {
  return (
    <PageShell title="About">
      <p>
        de-escalation is a small consultancy that builds custom social
        simulation software, run by two partners.
      </p>
      <ul>
        <li>
          <strong>A sociology expert</strong>, who frames the question and
          turns theory into model rules.
        </li>
        <li>
          <strong>A developer</strong>, who builds the software and works on
          social dynamics and simulation.
        </li>
      </ul>
      <p>
        <Placeholder id="about-why">
          Draft. Sociologists understand the mechanisms but rarely build the
          software; developers build the software but rarely know the
          mechanisms. This pairing covers both.
        </Placeholder>
      </p>
      <p>
        <Placeholder id="about-bios">
          Short role descriptions, affiliations and legal details to follow.
          Partners are described by role only for now.
        </Placeholder>
      </p>
    </PageShell>
  );
}
