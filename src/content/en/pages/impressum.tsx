import { PageShell } from "@/components/page-shell";
import { Placeholder } from "@/components/placeholder";

export const title = "Impressum";

export function Body() {
  return (
    <PageShell title="Impressum">
      <p>
        <Placeholder id="impressum-legal">
          Legal notice to follow, once the legal form is agreed. Fields needed:
          legal form and name, address, registration, VAT number, person
          responsible for content.
        </Placeholder>
      </p>
    </PageShell>
  );
}
