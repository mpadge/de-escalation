import { Card } from "@/components/card";
import { PageShell } from "@/components/page-shell";
import { Placeholder } from "@/components/placeholder";
import { Prose } from "@/components/prose";

export const title = "Evidence";

export function Body() {
  return (
    <PageShell title="Evidence" wide>
      <Prose>
        <p>
          We show write-ups: findings and plain-language syntheses. We do not
          publish our code.
        </p>
      </Prose>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card title="Escalation: a first simulation study">
          <p>
            <Placeholder id="evidence-escalation">
              General summary to be written. The findings can be stated
              publicly but are not yet published. A non-technical synthesis
              exists and will be summarised here.
            </Placeholder>
          </p>
        </Card>
        <Card title="Evidence for the two models">
          <p>
            <Placeholder id="evidence-models">
              Evidence for the escalation and climate adaptation models will
              follow once they are built.
            </Placeholder>
          </p>
        </Card>
      </div>
    </PageShell>
  );
}
