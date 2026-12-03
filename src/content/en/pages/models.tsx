import { PageShell } from "@/components/page-shell";
import { Placeholder } from "@/components/placeholder";

export const title = "Models";

export function Body() {
  return (
    <PageShell title="Models">
      <p>
        We work with two models. Both are described here; neither is implemented
        yet, so this page describes them and shows no results.
      </p>

      <h2 id="escalation">1. Escalation and de-escalation</h2>
      <p>
        A social model on three linked levels: <strong>micro</strong>{" "}
        (individuals), <strong>meso</strong> (groups or networks) and{" "}
        <strong>macro</strong> (society). It asks how escalation and
        de-escalation arise from what happens between these levels.
      </p>
      <p>
        <strong>Outputs:</strong> beliefs, willingness, and readiness to make or
        accept changes, or not.
      </p>

      <h2 id="climate">2. Climate adaptation</h2>
      <p>
        The same micro-meso-macro model, embedded in a higher level: climate.
        All social levels sit inside it.
      </p>
      <ul>
        <li>
          Climate is <strong>exogenous only</strong>: it acts on people, and the
          model does not include any human effect on climate.
        </li>
        <li>Climate is presumed to be <strong>regional</strong>.</li>
        <li>
          It acts in one of two ways: as a <strong>diffuse, slow driver</strong>,
          or as a <strong>sudden, more localised shock</strong>.
        </li>
      </ul>
      <p>
        <Placeholder id="models-shock-types">
          Shock types are not decided. Options under discussion: parameterised
          shocks, or a few types such as single events, seasonal anomalies and
          longer-term slow change.
        </Placeholder>
      </p>
      <p>
        <strong>Outputs:</strong> as for model 1: beliefs, willingness, and
        readiness to make or accept changes, or not.
      </p>
      <p>
        <Placeholder id="models-fit">
          How “de-escalation” fits the climate model is still open and is not
          claimed here.
        </Placeholder>
      </p>

      <h2>Status</h2>
      <p>
        <Placeholder id="models-diagram">
          Model diagrams and the partner’s sketches to follow.
        </Placeholder>
      </p>
    </PageShell>
  );
}
