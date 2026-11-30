/**
 * All site copy lives here. Edit this file to change any text on the site;
 * components read from it and never hard-code content.
 */

export type Link = { label: string; href: string };

export type Metric = { value: string; label: string };

export type Project = {
  /** Used by the /terminal `cat <slug>` command. */
  slug: string;
  title: string;
  summary: string;
  highlights: string[];
  tags: string[];
  repo: string;
  findings?: string;
  status?: { label: string; note: string };
  metrics?: Metric[];
  featured?: boolean;
};

export type TimelineItem = { role: string; org: string; period: string; note?: string };

export type SkillGroup = { group: string; items: string[] };

export const site = {
  name: "Samyak Jain",
  tagline: "RL environments & evaluation infrastructure · low-latency C++/Rust systems",
  description:
    "Samyak Jain builds RL environments and the infrastructure that evaluates agents fairly (verifiers, sandboxed graders, agent benchmarks), and low-latency systems in C++/Rust.",
  /** Production URL, used for canonical links, sitemap and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://samyakjain-dev.vercel.app",
  /** Path under /public. The resume link only shows once this file exists. */
  resume: "/Samyak_Jain_Resume.pdf",
};

export const links = {
  github: "https://github.com/SamyakJain092006",
  linkedin: "https://www.linkedin.com/in/samyak-jain-041505377",
  email: "samyakjain092006@gmail.com",
};

export const heroTags = [
  "C++20",
  "Rust",
  "Python",
  "Tokio",
  "Docker",
  "Gymnasium",
  "GoogleTest",
  "Linux/POSIX",
];

export const about = [
  "CS undergraduate at NIT Warangal (CGPA 9.24/10, 2025–2029), ICPC Regionalist '25 and Codeforces Specialist.",
  "I build RL environments and the infrastructure that evaluates agents fairly (verifiers, sandboxed graders, agent benchmarks), and low-latency systems in C++/Rust, with a focus on correctness, reproducibility and measured performance.",
];

export const projects: Project[] = [
  {
    slug: "rl-gym",
    title: "RL Gym & Evaluation Suite",
    summary:
      "Tournament evaluation engine and Gymnasium-style RL environment for CSES NIT Warangal's Buckshot Roulette RL Hackathon (2–4 player, partially observable game).",
    highlights: [
      "Sandboxed bots (Docker, JSON-lines protocol), per-move time budgets, fault-based disqualification, seeded all-seating tournaments.",
      "Engine verifier: 447k action-mask checks, invariants, no-leak tests; found and fixed 3 engine bugs.",
      "Exact-belief agent beat the naive baseline 71.7% (CI 68.8–74.4%, 1,000 matches).",
      "Red team: 12 adversarial bots; memory-peeking bot wins 95% in-process, no gain sandboxed. Coding-agent benchmark with hidden tests and sha256 tamper detection.",
    ],
    tags: ["Python", "Docker", "RL", "Evaluation"],
    repo: "https://github.com/SamyakJain092006/CSES-arcade-RL-hackathon",
    findings:
      "https://github.com/SamyakJain092006/CSES-arcade-RL-hackathon/blob/main/FINDINGS.md",
    metrics: [
      { value: "447k", label: "action-mask checks" },
      { value: "3", label: "engine bugs fixed" },
      { value: "71.7%", label: "win vs baseline · CI 68.8–74.4%" },
      { value: "12", label: "red-team bots" },
    ],
    featured: true,
  },
  {
    slug: "kestrel",
    title: "Kestrel: HFT Research Stack",
    summary:
      "C++20 stack to replay Nasdaq TotalView-ITCH 5.0, rebuild the L3 order book, and backtest market-making on a deterministic exchange simulator with latency and queue-position models.",
    status: {
      label: "In progress",
      note: "Foundation and order-book core done; ITCH 5.0 decoder and L3 book next.",
    },
    highlights: [
      "Price-time-priority limit order book core; GoogleTest; CMake presets with ASan/UBSan.",
      "Design records: 32-byte cache-line event record, determinism by construction.",
      "Reproducible benchmarking: CPU pinning, recorded environment.",
    ],
    tags: ["C++20", "CMake", "GoogleTest"],
    repo: "https://github.com/SamyakJain092006/Kestrel",
  },
  {
    slug: "judgyguy",
    title: "JudgyGuy: Sandboxed Online Judge",
    summary:
      "Async online judge in Rust: Axum REST API, Tokio worker pool, C++17 compile/run pipeline, JWT auth, admin panel.",
    highlights: [
      "Isolation with POSIX setrlimit, chroot jail and process groups; output caps; concurrency limiter.",
      "7 verdicts with peak-RSS memory and time.",
      "SQLite WAL for concurrent writes.",
    ],
    tags: ["Rust", "Tokio", "Axum", "SQLite", "POSIX"],
    repo: "https://github.com/SamyakJain092006/JudgyGuy",
  },
];

export const achievements: { title: string; detail?: string }[] = [
  { title: "ICPC Regionalist '25", detail: "Amritapuri Regional, 170th of 350+ teams" },
  { title: "1st Place, CSES Hackathon", detail: "NIT Warangal" },
  { title: "Codeforces Specialist" },
  { title: "JEE Advanced 2025", detail: "AIR 1540" },
  { title: "JEE Main 2025", detail: "AIR 1887" },
];

export const journey: TimelineItem[] = [
  {
    role: "Executive Member",
    org: "CSES NIT Warangal",
    period: "Aug 2026 – Present",
    note: "Built the RL Hackathon's evaluation engine.",
  },
  {
    role: "Executive Member",
    org: "Software Development Club",
    period: "Jan 2026 – Present",
  },
  {
    role: "B.Tech CSE",
    org: "NIT Warangal",
    period: "2025 – 2029",
    note: "CGPA 9.24/10",
  },
];

export const skills: SkillGroup[] = [
  { group: "Languages", items: ["C++", "Rust", "Python", "JavaScript", "SQL"] },
  {
    group: "Systems",
    items: ["Linux", "POSIX", "Sandboxing", "Concurrency", "Async (Tokio)", "Profiling", "Benchmarking"],
  },
  {
    group: "RL & Evaluation",
    items: ["Gymnasium environments", "Reward design", "Verifiers", "Rollout evaluation", "Red-teaming"],
  },
  {
    group: "Tools",
    items: ["Git", "Docker", "CMake", "Ninja", "GCC/Clang", "GDB", "Sanitizers", "GoogleTest", "SQLite"],
  },
];

export const contact = {
  cta: "Open to internships in RL evaluation, quant dev and systems engineering.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
