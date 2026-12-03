import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "404 | de-escalation" };

// Bypasses layouts (several root layouts), so it is self-contained. Shown for
// any unknown URL; plain dual-language text, no links.
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto max-w-5xl p-4">
          <h1 className="text-2xl font-semibold">
            404: Page not found / Seite nicht gefunden
          </h1>
        </main>
      </body>
    </html>
  );
}
