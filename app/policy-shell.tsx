import type { ReactNode } from "react";
import Link from "next/link";

export default function PolicyShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <main className="policy-page">
      <article className="policy-card">
        <Link className="policy-home" href="/">← Back to webinar</Link>
        <p className="policy-eyebrow">The Trading Minds</p>
        <h1>{title}</h1>
        <div className="policy-content">{children}</div>
        <Link className="policy-home policy-bottom-link" href="/">Return to webinar</Link>
      </article>
    </main>
  );
}
