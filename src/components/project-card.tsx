import type { Project } from "@/content";
import { GitHubIcon } from "./icons";
import { ExternalLink, Tag } from "./ui";

export function ProjectCard({ project }: { project: Project }) {
  const { title, date, summary, highlights, tags, repo, links, findings, status, metrics, featured } = project;

  return (
    <article
      className={`group relative rounded-xl border border-line bg-bg-elev/60 transition-colors duration-300 hover:border-line-strong ${
        featured ? "p-5 sm:p-7" : "p-5 sm:p-6"
      }`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        {featured && <Tag accent>featured</Tag>}
        {status && (
          <span className="inline-flex items-center gap-1.5 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[11px] leading-5 text-amber-700 dark:text-amber-300">
            <span className="pulse-dot size-1.5 rounded-full bg-current" aria-hidden="true" />
            {status.label}
          </span>
        )}
        {date && <span className="tabular font-mono text-xs text-faint">{date}</span>}
      </div>

      <h3 className={`mt-3 font-semibold tracking-tight text-fg ${featured ? "text-xl sm:text-2xl" : "text-lg"}`}>
        <ExternalLink href={repo} className="hover:text-accent focus-visible:text-accent">
          {title}
        </ExternalLink>
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{summary}</p>
      {status?.note && <p className="mt-2 font-mono text-xs text-faint">status: {status.note}</p>}

      {metrics && (
        <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-lg border border-line sm:grid-cols-4">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`flex flex-col-reverse justify-between gap-1 border-line p-3 sm:p-4 ${i % 2 === 0 ? "border-r" : ""} ${
                i < 2 ? "border-b sm:border-b-0" : ""
              } ${i === 1 ? "sm:border-r" : ""} ${i === 2 ? "sm:border-r" : ""}`}
            >
              <dt className="font-mono text-[11px] leading-snug text-faint">{m.label}</dt>
              <dd className="tabular font-mono text-xl font-medium text-accent sm:text-2xl">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-fg/85">
        {highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
            <span>{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
          {tags.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
          {findings && (
            <ExternalLink href={findings} className="inline-flex items-center text-accent hover:underline">
              Findings
            </ExternalLink>
          )}
          {links?.map((l) => (
            <ExternalLink key={l.href} href={l.href} className="inline-flex items-center text-accent hover:underline">
              {l.label}
            </ExternalLink>
          ))}
          <ExternalLink href={repo} className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
            <GitHubIcon className="size-3.5" />
            GitHub
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}
