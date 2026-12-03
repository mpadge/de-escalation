import { PageShell } from "@/components/page-shell";
import { Placeholder } from "@/components/placeholder";

export const title = "Privacy";

export function Body() {
  return (
    <PageShell title="Privacy">
      <p>
        This site sets no cookies and uses no analytics, trackers or external
        fonts or scripts.
      </p>
      <p>
        <Placeholder id="privacy-legal">
          Full privacy notice to follow, including hosting details and
          contact for data requests. Not yet legally checked.
        </Placeholder>
      </p>
    </PageShell>
  );
}
