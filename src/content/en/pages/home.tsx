import Link from "next/link";
import { Card } from "@/components/card";
import { PageShell } from "@/components/page-shell";
import { Placeholder } from "@/components/placeholder";
import { Prose } from "@/components/prose";
import type { PageProps } from "../../pages";

export const title = "de-escalation";

export function Body({ lang }: PageProps) {
  const base = `/${lang}`;
  return (
    <PageShell title="de-escalation" wide>
      <Prose>
        <p className="text-xl">Social simulation for research and policy.</p>
        <p>
          <Placeholder id="home-problem">
            Draft problem statement, to be replaced. Decisions about social
            systems (escalation, polarisation, diffusion, cooperation) are often
            made on intuition or on static statistics. Simulation lets you test
            “what if” before acting. Off-the-shelf tools rarely fit the
            question: sociologists understand the mechanisms but seldom build
            the software, and developers build the software but seldom know the
            mechanisms. We cover both.
          </Placeholder>
        </p>
      </Prose>

      <section aria-labelledby="home-models" className="mt-10">
        <h2 id="home-models" className="mb-4 text-xl font-semibold">
          Two models
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Escalation and de-escalation" href={`${base}/models/#escalation`}>
            <p>
              A micro-meso-macro social model: how beliefs and willingness to
              change move between individuals, groups and society.
            </p>
          </Card>
          <Card title="Climate adaptation" href={`${base}/models/#climate`}>
            <p>
              The same model, embedded in a regional climate level that acts as
              a slow driver or a sudden shock.
            </p>
          </Card>
        </div>
      </section>

      <section aria-labelledby="home-study" className="mt-10">
        <Prose>
          <h2 id="home-study">How a study works</h2>
          <p>
            <Placeholder id="home-steps">
              Draft stages, to be confirmed with the partner.
            </Placeholder>
          </p>
          <ol>
            <li>Frame your question in terms of social mechanisms.</li>
            <li>Build the simulation model for that question.</li>
            <li>Run and analyse the simulations.</li>
            <li>Hand over a synthesis and a report you can use.</li>
          </ol>
          <p>
            One study, one fixed price, agreed before work starts.{" "}
            <Link href={`${base}/work-with-us/`}>Work with us</Link>.
          </p>
        </Prose>
      </section>

      <section aria-labelledby="home-evidence" className="mt-10">
        <Prose>
          <h2 id="home-evidence">Evidence</h2>
          <p>
            <Placeholder id="home-evidence-teaser">
              One general sentence on the escalation study, to follow once the
              write-up is ready.
            </Placeholder>{" "}
            <Link href={`${base}/evidence/`}>See the evidence page</Link>.
          </p>
        </Prose>
      </section>
    </PageShell>
  );
}
