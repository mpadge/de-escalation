import { PageShell } from "@/components/page-shell";
import { Placeholder } from "@/components/placeholder";

export const title = "Contact";

export function Body() {
  return (
    <PageShell title="Contact">
      <p>
        <Placeholder id="contact-route">
          Contact route to follow.
        </Placeholder>
      </p>
    </PageShell>
  );
}
