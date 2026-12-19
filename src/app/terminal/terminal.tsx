"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { about, achievements, links, profiles, projects, site } from "@/content";

type Entry = { cmd: string; out: ReactNode };

const COMMANDS: [string, string][] = [
  ["help", "list commands"],
  ["whoami", "who is this"],
  ["ls projects", "list projects"],
  ["cat <project>", "show a project, e.g. cat rl-gym"],
  ["findings", "open the RL evaluation findings"],
  ["resume", "get the resume PDF"],
  ["contact", "ways to reach me"],
  ["clear", "clear the screen"],
  ["exit", "back to the main site"],
];

const COMPLETIONS = [
  "help",
  "whoami",
  "ls projects",
  "findings",
  "resume",
  "contact",
  "clear",
  "exit",
  ...projects.map((p) => `cat ${p.slug}`),
];

function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="text-accent underline underline-offset-4 hover:opacity-80"
    >
      {children}
    </a>
  );
}

function run(input: string, resume: boolean): ReactNode | "clear" | "exit" {
  const [cmd, ...rest] = input.trim().split(/\s+/);
  const arg = rest.join(" ");

  switch (cmd) {
    case "":
      return null;
    case "help":
      return (
        <div className="grid grid-cols-[minmax(9rem,auto)_1fr] gap-x-6">
          {COMMANDS.map(([c, d]) => (
            <div key={c} className="contents">
              <span className="text-fg">{c}</span>
              <span className="text-muted">{d}</span>
            </div>
          ))}
        </div>
      );
    case "whoami":
      return (
        <div className="space-y-2">
          <p className="text-fg">{site.name}</p>
          <p className="text-accent">{site.tagline}</p>
          {about.map((p) => (
            <p key={p} className="text-muted">
              {p}
            </p>
          ))}
          <ul className="text-muted">
            {achievements.map((a) => (
              <li key={a.title}>
                * {a.title}
                {a.detail ? ` (${a.detail})` : ""}
              </li>
            ))}
          </ul>
        </div>
      );
    case "ls":
      if (arg && arg !== "projects" && arg !== "projects/") {
        return <span className="text-red-500 dark:text-red-400">ls: cannot access &apos;{arg}&apos;: No such file or directory</span>;
      }
      return (
        <ul>
          {projects.map((p) => (
            <li key={p.slug}>
              <span className="inline-block w-28 text-accent">{p.slug}</span>
              <span className="text-muted">{p.title}</span>
            </li>
          ))}
        </ul>
      );
    case "cat": {
      const slug = arg.replace(/^projects\//, "").toLowerCase();
      if (!slug) return <span className="text-muted">usage: cat &lt;project&gt;. Try `ls projects`.</span>;
      const p = projects.find((x) => x.slug === slug);
      if (!p) {
        return (
          <span className="text-red-500 dark:text-red-400">
            cat: {arg}: No such file. Available: {projects.map((x) => x.slug).join(", ")}
          </span>
        );
      }
      return (
        <div className="space-y-2">
          <p className="font-semibold text-fg">
            # {p.title}
            {p.status && <span className="ml-2 text-amber-600 dark:text-amber-300">[{p.status.label}]</span>}
          </p>
          {p.date && <p className="text-faint">date: {p.date}</p>}
          <p className="text-muted">{p.summary}</p>
          {p.status?.note && <p className="text-faint">status: {p.status.note}</p>}
          {p.metrics && (
            <p className="text-accent">{p.metrics.map((m) => `${m.value} ${m.label}`).join("  |  ")}</p>
          )}
          <ul>
            {p.highlights.map((h) => (
              <li key={h} className="text-fg/85">
                - {h}
              </li>
            ))}
          </ul>
          <p className="text-faint">tags: {p.tags.join(", ")}</p>
          <p>
            <A href={p.repo}>GitHub</A>
            {p.links?.map((l) => (
              <span key={l.href}>
                {"  "}
                <A href={l.href}>{l.label}</A>
              </span>
            ))}
            {p.findings && (
              <>
                {"  "}
                <A href={p.findings}>FINDINGS.md</A>
              </>
            )}
          </p>
        </div>
      );
    }
    case "findings": {
      const p = projects.find((x) => x.findings);
      return p?.findings ? (
        <span>
          {p.title}: <A href={p.findings}>FINDINGS.md</A>
        </span>
      ) : (
        <span className="text-muted">No findings published yet.</span>
      );
    }
    case "resume":
      return resume ? (
        <A href={site.resume}>Resume</A>
      ) : (
        <span className="text-muted">Resume coming soon. Meanwhile, try `contact`.</span>
      );
    case "contact":
      return (
        <ul>
          <li>
            <span className="inline-block w-24 text-faint">email</span>
            <A href={`mailto:${links.email}`}>{links.email}</A>
          </li>
          <li>
            <span className="inline-block w-24 text-faint">github</span>
            <A href={links.github}>{links.github}</A>
          </li>
          <li>
            <span className="inline-block w-24 text-faint">linkedin</span>
            <A href={links.linkedin}>{links.linkedin}</A>
          </li>
          {profiles.map((l) => (
            <li key={l.href}>
              <span className="inline-block w-24 text-faint">{l.label.toLowerCase()}</span>
              <A href={l.href}>{l.href}</A>
            </li>
          ))}
        </ul>
      );
    case "clear":
      return "clear";
    case "exit":
      return "exit";
    case "sudo":
      return <span className="text-muted">Nice try. This incident will be reported.</span>;
    default:
      return <span className="text-red-500 dark:text-red-400">command not found: {cmd}. Type `help`.</span>;
  }
}

const PROMPT = (
  <span className="shrink-0 select-none">
    <span className="text-accent">guest@samyak</span>
    <span className="text-faint">:</span>
    <span className="text-sky-600 dark:text-sky-400">~</span>
    <span className="text-faint">$ </span>
  </span>
);

export function Terminal({ hasResume }: { hasResume: boolean }) {
  const [entries, setEntries] = useState<Entry[]>([
    { cmd: "help", out: run("help", hasResume) as ReactNode },
  ]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [entries]);

  function submit() {
    const cmd = value;
    setValue("");
    setCursor(-1);
    if (cmd.trim()) setHistory((h) => [cmd, ...h]);
    const out = run(cmd, hasResume);
    if (out === "clear") return setEntries([]);
    if (out === "exit") {
      router.push("/");
      return;
    }
    setEntries((e) => [...e, { cmd, out }]);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      submit();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(cursor + 1, history.length - 1);
      if (next >= 0) {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = cursor - 1;
      setCursor(Math.max(next, -1));
      setValue(next >= 0 ? history[next] : "");
    } else if (e.key === "Tab") {
      const v = value.trimStart();
      if (!v) return;
      const matches = COMPLETIONS.filter((c) => c.startsWith(v));
      if (matches.length) {
        e.preventDefault();
        if (matches.length === 1) setValue(matches[0]);
        else setEntries((en) => [...en, { cmd: value, out: <span className="text-muted">{matches.join("   ")}</span> }]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-4xl flex-col px-4 py-8 sm:px-8 sm:py-14">
      <div className="mb-4 flex items-center justify-between font-mono text-xs text-muted">
        <h1>
          <span className="text-fg">{site.name}</span> / terminal
        </h1>
        <Link href="/" className="hover:text-fg">
          ← back to site
        </Link>
      </div>

      <div
        className="flex-1 overflow-hidden rounded-xl border border-line focus-within:border-line-strong bg-bg-elev/80 shadow-2xl shadow-black/20"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3" aria-hidden="true">
          <span className="size-3 rounded-full bg-line-strong" />
          <span className="size-3 rounded-full bg-line-strong" />
          <span className="size-3 rounded-full bg-line-strong" />
          <span className="ml-3 font-mono text-xs text-faint">guest@samyak: ~</span>
        </div>

        <div className="max-h-[calc(100dvh-12rem)] overflow-y-auto p-4 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm">
          <p className="mb-4 text-muted">
            Welcome. This shell reads the same data as the main site. Tab completes, ↑/↓ for history.
          </p>
          <div role="log" aria-live="polite" aria-label="Terminal output" className="space-y-4">
            {entries.map((e, i) => (
              <div key={i}>
                <div className="flex flex-wrap">
                  {PROMPT}
                  <span className="break-all text-fg">{e.cmd}</span>
                </div>
                {e.out && <div className="mt-1 break-words">{e.out}</div>}
              </div>
            ))}
          </div>

          <form
            className="mt-4 flex items-center"
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
          >
            {PROMPT}
            <label htmlFor="term-input" className="sr-only">
              Terminal command
            </label>
            <input
              id="term-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoFocus
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              className="min-w-0 flex-1 bg-transparent text-base text-fg caret-accent outline-none sm:text-sm"
            />
          </form>
          <div ref={endRef} />
        </div>
      </div>
    </main>
  );
}
