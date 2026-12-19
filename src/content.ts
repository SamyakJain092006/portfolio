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
  status?: { label: string; note?: string };
  metrics?: Metric[];
  featured?: boolean;
};

export type TimelineItem = { role: string; org: string; period: string; note?: string };

export type SkillGroup = { group: string; items: string[] };

export const site = {
  name: "Samyak Jain",
  tagline: "Payments & trading systems · low-latency C++/Rust · RL evaluation infrastructure",
  description:
    "Samyak Jain: payments and trading systems in C++, Rust and Python. Ledger Lens, JudgyGuy, Kestrel.",
  /** Production URL, used for canonical links, sitemap and Open Graph. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://samyakjain-dev.vercel.app",
  /** Path under /public. The resume link only shows once this file exists. */
  resume: "/Samyak_Jain_Resume.pdf",
};

export const links = {
  github: "https://github.com/SamyakJain092006",
  linkedin: "https://www.linkedin.com/in/samyak-jain-041505377",
  email: "sj25csb0a04@student.nitw.ac.in",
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
  "Java",
  "Python",
  "FastAPI",
  "scikit-learn",
  "SQL",
  "Tokio",
  "Docker",
  "Linux/POSIX",
];

export const about = [
  "B.Tech in Computer Science and Engineering at NIT Warangal (2025–2029), CGPA 9.25/10. ICPC 2025 Regionalist, AMS Ascent Finalist (IIT Bombay) and Codeforces Specialist.",
  "I build payment and trading systems and evaluation infrastructure in C++, Rust and Python, with a focus on correctness (integer money, deterministic results, parity tests) and measured performance (latency percentiles, throughput, memory).",
];

export const projects: Project[] = [
  {
    slug: "ledger-lens",
    title: "Ledger Lens: Reconciliation & Fraud Engine",
    date: "Dec 2026",
    summary: "Reconciles merchant, card-network and bank payment records; scores fraud.",
    highlights: [
      "Reconciliation: matches the three records by id, with a fuzzy fallback (card, merchant, amount, time); labels each break with one of 7 reason codes and its amount at risk. Precision/recall 1.000 on all break types.",
      "Speed: C++ engine (pybind11) reconciles 1M transactions in 1.15 s vs 5.84 s in pandas (5.1×; 24.6× at 10K) with 36% less memory; integer money (paise, no floats) keeps it bit-identical to the pandas reference.",
      "Fraud detection: streaming C++ rules (velocity, impossible travel, amount spike) at 0.65 µs median, 1.85 µs p99, 1.38M txn/s, stacked with gradient boosting: PR-AUC 0.943, precision 0.921, recall 0.801.",
      "Service: FastAPI scoring API at 21.8 ms median, 41.1 ms p99, live dashboard, Docker, CI; 141 unit tests.",
    ],
    tags: ["C++20", "Python", "FastAPI", "scikit-learn", "SQL"],
    repo: "https://github.com/SamyakJain092006/Ledger-Lens",
    links: [{ label: "Deploy", href: "https://ledger-lens-ashy.vercel.app/dashboard" }],
    featured: true,
  },
  {
    slug: "judgyguy",
    title: "JudgyGuy: Sandboxed Online Judge",
    date: "Jul 2026",
    summary: "A Codeforces-style judge: submit C++ code, get a verdict with time and memory used.",
    highlights: [
      "Architecture: Axum REST API returns a job id instantly; a Tokio worker queue compiles and judges it.",
      "Sandbox: untrusted code runs as nobody in a chroot jail with setrlimit caps on memory, CPU and file size, a 64 KiB output cap and at most 5 concurrent runs.",
      "Results: 7 verdicts (AC, WA, CE, TLE, MLE, RE, IE) with time and peak memory; SQLite in WAL mode; 99% correct verdicts in a 500-run stress test per mode.",
    ],
    tags: ["Rust", "Tokio", "Axum", "SQLite", "POSIX"],
    repo: "https://github.com/SamyakJain092006/JudgyGuy",
  },
  {
    slug: "kestrel",
    title: "Kestrel: HFT Research Stack",
    summary: "Replay Nasdaq market data, rebuild the order book, and test market-making strategies.",
    status: { label: "In progress" },
    highlights: [
      "Goal: rebuild the order book from Nasdaq ITCH 5.0 data and backtest market making on a simulated exchange with latency and queue-position models.",
      "Done: design records for a 32-byte cache-friendly event record and deterministic replay (simulated clock, seeded RNG); a tested price-time-priority order book, ASan/UBSan builds and reproducible benchmark scripts.",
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
    detail: "Qualified for the onsite regional; placed 170th of 350+ teams",
  },
  {
    title: "AMS Ascent Finalist, IIT Bombay",
    detail: "Jane Street-sponsored C++ contest; 14th of 100 in Round 2",
  },
  {
    title: "1st Place, ML Track, Noobathon",
    detail: "Built a Clash Royale match-prediction ML model in a team of 3",
  },
  {
    title: "Competitive Programming",
    detail: "1,080+ LeetCode problems (690+ Medium/Hard); rating 1,820, top 7.67%",
  },
  { title: "Codeforces Specialist", detail: "Max rating 1442; 510+ problems solved" },
];

export const journey: TimelineItem[] = [
  {
    role: "Executive Member",
    org: "CSES NIT Warangal",
    period: "Aug 2026 – Present",
    note: "Built the RL Hackathon evaluator.",
  },
  {
    role: "Executive Member",
    org: "Software Development Club, NIT Warangal",
    period: "Jan 2026 – Present",
  },
  {
    role: "B.Tech in Computer Science and Engineering",
    org: "National Institute of Technology, Warangal",
    period: "2025 – 2029",
    note: "CGPA 9.25/10",
  },
  {
    role: "Class XII, CBSE",
    org: "Explore International School",
    period: "2025",
    note: "91.42%",
  },
  {
    role: "Class X, ICSE",
    org: "St. Helen's School",
    period: "2023",
    note: "98.6%",
  },
];

export const skills: SkillGroup[] = [
  { group: "Languages", items: ["C++", "Java", "Rust", "Python", "SQL", "JavaScript"] },
  {
    group: "Payments & Fintech",
    items: ["Reconciliation", "Settlement", "Fraud Detection", "Rule Engines", "Integer Money Arithmetic"],
  },
  {
    group: "Backend & Data",
    items: ["FastAPI", "Axum", "Tokio", "REST APIs", "pandas", "scikit-learn"],
  },
  { group: "Databases", items: ["PostgreSQL", "SQLite"] },
  {
    group: "Systems",
    items: ["Linux", "POSIX", "Sandboxing", "Concurrency", "pybind11", "Cache Locality", "Profiling", "Benchmarking"],
  },
  {
    group: "CS Fundamentals",
    items: ["Data Structures and Algorithms", "OOP", "Computer Architecture"],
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
