import Link from "next/link";
import {
  about,
  achievements,
  contact,
  heroTags,
  journey,
  links,
  nav,
  profiles,
  projects,
  site,
  skills,
} from "@/content";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { ProjectCard } from "@/components/project-card";
import { SectionNav } from "@/components/section-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { ExternalLink, Section, Tag } from "@/components/ui";
import { hasResume } from "@/lib/resume";

export default function Home() {
  const resume = hasResume();
  const idx = (id: (typeof nav)[number]["id"]) => nav.findIndex((n) => n.id === id) + 1;

  return (
    <div className="mx-auto max-w-screen-xl px-4 sm:px-8 lg:px-16">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-fg focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>

      <div className="lg:flex lg:justify-between lg:gap-16">
        {/* Left column: sticky on desktop */}
        <header className="pt-14 sm:pt-20 lg:sticky lg:top-0 lg:flex lg:max-h-dvh lg:w-[42%] lg:flex-col lg:justify-between lg:py-20">
          <div>
            <p className="font-mono text-xs text-faint">
              <span className="text-accent">~/</span>samyak <span className="text-accent">$</span> whoami
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-fg sm:text-5xl">{site.name}</h1>
            <p className="mt-4 max-w-md text-lg leading-snug text-fg/90">
              {site.tagline.split(" · ").map((part, i) =>
                i === 0 ? (
                  <span key={part}>{part}</span>
                ) : (
                  <span key={part} className="block text-muted sm:inline">
                    <span className="hidden text-faint sm:inline"> · </span>
                    <span className="sm:whitespace-nowrap">{part}</span>
                  </span>
                ),
              )}
            </p>

            <ul className="mt-6 flex max-w-md flex-wrap gap-1.5" aria-label="Core technologies">
              {heroTags.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>

            <SectionNav items={nav} />
          </div>

          <div className="mt-8 flex items-center gap-2 lg:mt-0">
            <SocialLinks resume={resume} />
            <span className="mx-1 h-5 w-px bg-line" aria-hidden="true" />
            <ThemeToggle />
          </div>
        </header>

        {/* Right column: scrolling content */}
        <main id="content" className="pt-16 lg:w-[58%] lg:py-20">
          <Section id="about" index={idx("about")} title="About">
            <div className="space-y-4 text-[17px] leading-relaxed text-muted">
              {about.map((p) => (
                <p key={p} className="[&:first-child]:text-fg/90">
                  {p}
                </p>
              ))}
            </div>
          </Section>

          <Section id="projects" index={idx("projects")} title="Projects">
            <div className="space-y-6">
              {projects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Section>

          <Section id="achievements" index={idx("achievements")} title="Achievements">
            <ul className="divide-y divide-line border-y border-line">
              {achievements.map((a) => (
                <li key={a.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
                  <span className="font-medium text-fg">{a.title}</span>
                  {a.detail && <span className="tabular font-mono text-xs text-muted">{a.detail}</span>}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="journey" index={idx("journey")} title="Journey">
            <ol className="relative ml-1 border-l border-line">
              {journey.map((j) => (
                <li key={`${j.org}-${j.role}`} className="relative pb-8 pl-6 last:pb-0">
                  <span
                    className="absolute -left-[5px] top-1.5 size-[9px] rounded-full border border-accent bg-bg"
                    aria-hidden="true"
                  />
                  <p className="tabular font-mono text-xs text-faint">{j.period}</p>
                  <h3 className="mt-1 font-medium text-fg">
                    {j.role}
                    <span className="text-muted"> · {j.org}</span>
                  </h3>
                  {j.note && <p className="mt-1 text-[15px] text-muted">{j.note}</p>}
                </li>
              ))}
            </ol>
          </Section>

          <Section id="skills" index={idx("skills")} title="Skills">
            <dl className="space-y-5">
              {skills.map((g) => (
                <div key={g.group} className="grid gap-2 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <dt className="pt-0.5 font-mono text-xs uppercase tracking-wider text-faint">{g.group}</dt>
                  <dd>
                    <ul className="flex flex-wrap gap-1.5">
                      {g.items.map((s) => (
                        <li key={s}>
                          <Tag>{s}</Tag>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="contact" index={idx("contact")} title="Contact">
            <p className="max-w-lg text-2xl font-medium leading-snug tracking-tight text-fg">{contact.cta}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${links.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-fg px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                <MailIcon className="size-4" />
                Email
                <span className="sr-only">: {links.email}</span>
              </a>
              {resume && (
                <a
                  href={site.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-line-strong"
                >
                  <FileIcon className="size-4" />
                  Resume
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
              <ExternalLink href={links.github} className="inline-flex items-center text-muted hover:text-fg">
                GitHub
              </ExternalLink>
              <ExternalLink href={links.linkedin} className="inline-flex items-center text-muted hover:text-fg">
                LinkedIn
              </ExternalLink>
              {profiles.map((l) => (
                <ExternalLink key={l.href} href={l.href} className="inline-flex items-center text-muted hover:text-fg">
                  {l.label}
                </ExternalLink>
              ))}
            </div>
          </Section>

          <footer className="border-t border-line py-10 font-mono text-xs text-faint">
            <p>
              Built with Next.js &amp; Tailwind, deployed on Vercel. Prefer a shell?{" "}
              <Link href="/terminal" className="text-accent underline underline-offset-4 hover:opacity-80">
                Open the terminal →
              </Link>
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

function SocialLinks({ resume }: { resume: boolean }) {
  const item = "inline-flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:text-fg hover:bg-accent-soft";
  return (
    <ul className="flex items-center gap-1" aria-label="Social links">
      <li>
        <a href={links.github} target="_blank" rel="noopener noreferrer" className={item} aria-label="GitHub (opens in a new tab)">
          <GitHubIcon />
        </a>
      </li>
      <li>
        <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={item} aria-label="LinkedIn (opens in a new tab)">
          <LinkedInIcon />
        </a>
      </li>
      <li>
        <a href={`mailto:${links.email}`} className={item} aria-label={`Email ${links.email}`}>
          <MailIcon />
        </a>
      </li>
      {resume && (
        <li>
          <a href={site.resume} target="_blank" rel="noopener noreferrer" className={item} aria-label="Resume PDF (opens in a new tab)">
            <FileIcon />
          </a>
        </li>
      )}
    </ul>
  );
}
