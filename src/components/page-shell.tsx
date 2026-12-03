import { Prose } from "./prose";

// Standard page body: one h1, then content. `wide` skips the narrow text
// column (for card grids); sections inside should then use <Prose> themselves.
export function PageShell({
  title,
  wide = false,
  children,
}: {
  title: string;
  wide?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold">{title}</h1>
      {wide ? children : <Prose>{children}</Prose>}
    </>
  );
}
