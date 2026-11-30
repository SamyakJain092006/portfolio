import type { ReactNode } from "react";
import { ArrowUpRight } from "./icons";

/** External link: always new tab with rel="noopener noreferrer". */
export function ExternalLink({
  href,
  children,
  className = "",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`group/link ${className}`}>
      {children}
      {arrow && (
        <ArrowUpRight className="ml-1 inline-block size-3.5 shrink-0 translate-y-[-1px] transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Tag({ children, accent = false }: { children: ReactNode; accent?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] leading-5 ${
        accent ? "border-accent/30 bg-accent-soft text-accent" : "border-line text-muted"
      }`}
    >
      {children}
    </span>
  );
}

export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 py-12 first:pt-0 lg:py-16">
      <h2
        id={`${id}-title`}
        className="mb-8 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted"
      >
        <span className="tabular text-accent">{String(index).padStart(2, "0")}</span>
        <span>{title}</span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </h2>
      {children}
    </section>
  );
}
