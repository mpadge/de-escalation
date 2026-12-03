// Visible marker for text that is not final. Every `id` must also be listed in
// PLACEHOLDERS.md (checked with scripts/check-placeholders.sh).
export function Placeholder({
  id,
  label = "Placeholder",
  children,
}: {
  id: string;
  label?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      data-placeholder={id}
      className="rounded bg-placeholder-bg px-1 text-placeholder-fg"
    >
      <strong className="font-semibold">{label}:</strong> {children}
    </span>
  );
}
