import Link from "next/link";

// Used for model, offer and case-study cards. `href` makes the title a link.
export function Card({
  title,
  href,
  children,
}: {
  title: string;
  href?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="rounded border border-rule p-5">
      <h3 className="text-lg font-semibold">
        {href ? <Link href={href}>{title}</Link> : title}
      </h3>
      <div className="mt-2 space-y-2 text-muted">{children}</div>
    </article>
  );
}
