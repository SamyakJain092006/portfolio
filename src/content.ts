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
  /** Optional date shown on the card, e.g. "Dec 2026". */
  date?: string;
  summary: string;
  highlights: string[];
  tags: string[];
  repo: string;
  /** Extra links (live demo, docs) shown next to the Code link. */
  links?: Link[];
  findings?: string;
  status?: { label: string; note: string };
  metrics?: Metric[];
  featured?: boolean;
};

export type TimelineItem = { role: string; org: string; period: string; note?: string };

export type SkillGroup = { group: string; items: string[] };

export const site = {
  name: "Samyak Jain",
  tagline: "Payments & trading systems · low-latency C++/Rust · RL evaluation infrastructure",
  description:
    "Samyak Jain: payments and trading systems in C++/Rust/Python. Ledger Lens, JudgyGuy, Kestrel.",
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

/** Competitive-programming profiles, shown in Contact and the terminal `contact` command. */
export const profiles: Link[] = [
  { label: "Codeforces", href: "https://codeforces.com/profile/SamyakJain092006" },
  { label: "CodeChef", href: "https://www.codechef.com/users/chef_johnwick" },
  { label: "LeetCode", href: "https://leetcode.com/u/SamyakJain_2006" },
];

export const heroTags = [
  "C++20",
  "Rust",
  "Python",
  "FastAPI",
  "scikit-learn",
  "SQL",
  "Tokio",
  "Docker",
  "GoogleTest",
  "Linux/POSIX",
];

export const about = [
  "CS undergraduate at NIT Warangal (B.Tech CSE, 2025–2029), CGPA 9.25/10. ICPC Regionalist '25, AMS Ascent Finalist and Codeforces Specialist.",
  "I build payment and trading systems and evaluation infrastructure in C++, Rust and Python, with a focus on correctness (integer money, deterministic results, parity tests) and measured performance (latency percentiles, throughput, memory).",
];

export const projects: Project[] = [
  {
    slug: "ledger-lens",
    title: "Ledger Lens: Payment Reconciliation & Fraud Engine",
    date: "Dec 2026",
    summary:
      "Reconciles merchant, card-network and bank payment records, and scores every payment for fraud in real time.",
    highlights: [
      "Reconciliation: matches the three records by transaction id, with a fuzzy fallback (card, merchant, amount, 120 s window) for missing or corrupted ids; labels each break with one of 7 reason codes and its amount at risk. Precision and recall 1.000 on every break type, even with 25% of ids corrupted (synthetic data).",
      "Speed: the C++ engine (via pybind11) reconciles 1M transactions in 1.15 s vs 5.84 s in pandas (5.1× faster; 24.6× at 10K) with 36% less memory (844 vs 1,326 MiB).",
      "Correctness: money is stored as integer minor units (no floats), so the C++ engine is bit-identical to the pandas reference engine; parity-tested.",
      "Fraud detection: streaming C++ rules (velocity, impossible travel, amount spike, new merchant category, odd hours) at 0.65 µs median, 1.85 µs p99, 1.38M transactions/s; stacked with Isolation Forest + gradient boosting: PR-AUC 0.943, precision 0.921, recall 0.801 at 1.12% fraud (rules alone: 0.622).",
      "Service: FastAPI scoring API at 21.8 ms median, 41.1 ms p99; live dashboard; Docker, CI; 37 GoogleTest + 104 pytest tests.",
    ],
    tags: ["C++20", "Python", "FastAPI", "scikit-learn", "SQL", "pybind11"],
    repo: "https://github.com/SamyakJain092006/Ledger-Lens",
    links: [
      { label: "Live demo", href: "https://ledger-lens-ashy.vercel.app/dashboard" },
      { label: "API docs", href: "https://ledger-lens-ashy.vercel.app/docs" },
    ],
    featured: true,
  },
  {
    slug: "judgyguy",
    title: "JudgyGuy: Sandboxed Online Judge",
    date: "Jul 2026",
    summary: "A Codeforces-style judge: submit C++ code, get a verdict with time and memory used.",
    highlights: [
      "Architecture: Axum REST API returns a job id instantly; a Tokio worker queue compiles with g++ -static and runs each test case; Firebase sign-in and an admin panel for problems.",
      "Sandbox: untrusted code runs as nobody in a chroot jail with setrlimit caps on memory, CPU, file size and core dumps; a timeout kills the whole process group; output capped at 64 KiB; at most 5 concurrent runs.",
      "Results: 7 verdicts (AC, WA, CE, TLE, MLE, RE, IE) with time and peak memory; SQLite in WAL mode; 99% correct verdicts on memory-limit and crash cases in a stress test of 500 submissions per failure mode.",
    ],
    tags: ["Rust", "Tokio", "Axum", "SQLite", "POSIX"],
    repo: "https://github.com/SamyakJain092006/JudgyGuy",
  },
  {
    slug: "kestrel",
    title: "Kestrel: HFT Research Stack",
    summary: "Replay Nasdaq market data, rebuild the order book, and test market-making strategies.",
    status: {
      label: "In progress",
      note: "Next: ITCH 5.0 decoder, then the new L3 order book.",
    },
    highlights: [
      "Goal: rebuild the order book from Nasdaq TotalView-ITCH 5.0 data and backtest market making on a simulated exchange with latency and queue-position models.",
      "Done so far: design records for a 32-byte cache-friendly event record and deterministic replay (simulated clock, seeded RNG); a tested price-time-priority order book; ASan/UBSan builds; reproducible benchmark scripts.",
    ],
    tags: ["C++20", "CMake", "GoogleTest"],
    repo: "https://github.com/SamyakJain092006/kestrel",
  },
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
  },
];

export const achievements: { title: string; detail?: string }[] = [
  {
    title: "ICPC 2025 Amritapuri Regionalist",
    detail: "Qualified for the onsite regional contest; placed 170th of 350+ teams",
  },
  {
    title: "AMS Ascent Finalist (sponsored by Jane Street)",
    detail: "Ranked 14th of 100 in Round 2 of a C++ low-latency optimization contest",
  },
  {
    title: "1st Place, ML Track, Noobathon",
    detail: "Built a Clash Royale match-prediction ML model in a team of 3",
  },
  {
    title: "Competitive Programming",
    detail: "1,080+ LeetCode problems (690+ Medium/Hard); LeetCode contest rating 1,820, top 7.67%",
  },
  { title: "Codeforces Specialist", detail: "Max rating 1442; 510+ problems solved" },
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
    note: "CGPA 9.25/10",
  },
];

export const skills: SkillGroup[] = [
  { group: "Languages", items: ["C++ (17/20)", "Rust", "Python", "SQL", "JavaScript"] },
  {
    group: "Payments & Fintech",
    items: ["Reconciliation", "Settlement", "Fraud Detection", "Rule Engines", "Integer Money Arithmetic"],
  },
  {
    group: "Backend & Data",
    items: ["FastAPI", "Axum", "Tokio", "REST APIs", "PostgreSQL", "SQLite", "pandas", "scikit-learn"],
  },
  {
    group: "Systems",
    items: ["Linux", "POSIX", "Sandboxing", "Concurrency", "pybind11", "Cache Locality", "Profiling", "Benchmarking"],
  },
  {
    group: "RL & Evaluation",
    items: ["Gymnasium environments", "Reward design", "Verifiers", "Rollout evaluation", "Red-teaming"],
  },
  {
    group: "Tools",
    items: ["Git", "Docker", "CMake", "Ninja", "GCC", "Clang", "GDB", "Sanitizers", "GoogleTest", "pytest", "CI"],
  },
];

export const contact = {
  cta: "Open to internships in fintech and payments, quant development, systems engineering and RL evaluation.",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "journey", label: "Journey" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;
