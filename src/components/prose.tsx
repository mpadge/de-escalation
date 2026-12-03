// Readable column for text pages. Headings and lists get sensible spacing.
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-prose space-y-4 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mt-6 [&_h3]:font-semibold [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6">
      {children}
    </div>
  );
}
