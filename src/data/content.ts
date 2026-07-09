import {
  Award, TestTube2, Code2, Boxes, Gauge, ShieldCheck, Server, Activity,
  Database, GitBranch, Braces, Sparkles, Bug, Terminal, FileText,
  Layers, Cpu, Rocket, LineChart, Zap,
} from "lucide-react";

export const PROFILE = {
  name: "Ashok K",
  role: "Software Development Engineer in Test",
  company: "Adobe",
  years: "3+",
  email: "ashokkupendrarao@gmail.com",
  phone: "+91 8904761578",
  location: "Bengaluru, Karnataka, India",
  github: "https://github.com/Ashokk-17",
  linkedin: "https://linkedin.com/in/ashok-k-ba1a64178/",
  resumeUrl: "/resume.pdf",
  photo: "/profile.jpg",
};

export const NAV = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Framework", "framework"],
  ["Process", "process"],
  ["Contact", "contact"],
] as const;

export const CONSOLE_LINES = [
  "$ npx playwright test --project=chromium",
  "✓ auth › user can sign in            [412ms]",
  "✓ api  › POST /orders returns 201    [88ms]",
  "✓ e2e  › checkout happy path         [1.2s]",
  "✓ ui   › cross-browser layout        [640ms]",
  "✓ db   › order row persisted (SQL)   [54ms]",
  "48 passed  ·  0 failed  ·  0 flaky",
];

export const HERO_TAGS = [
  "Playwright", "TypeScript", "CI/CD", "API", "Performance", "AI-assisted QA",
];

export const STATS = [
  { icon: Award, value: "3+", label: "Years at Adobe" },
  { icon: TestTube2, value: "1000+", label: "Test cases authored" },
  { icon: Code2, value: "500+", label: "Automation scripts" },
  { icon: Boxes, value: "5", label: "Enterprise products" },
  { icon: Gauge, value: "60%", label: "Faster regression" },
  { icon: ShieldCheck, value: "High", label: "Release confidence" },
];

export const EDUCATION = {
  degree: "Bachelor of Engineering (B.E.)",
  field: "Information Science & Engineering",
  school: "Atria University",
  cgpa: "9.13",
};

export const EXPERIENCE = [
  {
    company: "Adobe",
    role: "Software Development Engineer in Test (SDET)",
    period: "3+ years · Present",
    featured: true,
    points: [
      "Architected scalable Playwright + TypeScript automation frameworks adopted across multiple product squads.",
      "Automated end-to-end workflows spanning UI, API, and database layers for enterprise-scale products.",
      "Grew automated regression coverage by ~45%, converting fragile manual checks into reliable suites.",
      "Cut regression execution time by ~60% through parallel execution and sharded CI runs.",
      "Owned functional, smoke, sanity, integration, system and cross-browser testing across releases.",
      "Automated REST API validation and SQL-backed backend verification alongside UI E2E flows.",
      "Ran performance validation with JMeter and led defect analysis and root-cause investigations.",
      "Integrated suites into CI/CD (Jenkins / Azure DevOps) for gated, per-PR release validation.",
      "Created and validated Amazon Connect routing profiles across voice, chat, email and WhatsApp channels.",
      "Drove test strategy planning and boosted throughput with AI-assisted testing.",
    ],
  },
];

export const PROJECTS = [
  {
    name: "Amazon Connect",
    brand: "aws",
    kind: "Amazon Web Services · Omnichannel routing",
    accent: "#ff9900",
    overview:
      "Created and validated routing profiles for an Amazon Connect omnichannel integration, making sure every contact reached the right agent across every channel.",
    challenges:
      "Routing had to behave correctly across voice, chat, email and WhatsApp — each with different queues, priorities and agent availability.",
    strategy:
      "Built routing profiles and validated end-to-end routing per channel — verifying queue assignment, agent eligibility and fallback paths.",
    tech: ["Amazon Connect", "Routing Profiles", "Omnichannel", "Integration"],
    testing: ["Functional", "Integration", "E2E", "Cross-channel"],
    coverage: "All channels: voice, chat, email, WhatsApp",
    responsibilities: [
      "Created & configured routing profiles",
      "Validated routing for calls, chat, email & WhatsApp",
      "Verified queues, priorities & agent eligibility",
    ],
    impact: "Ensured contacts were routed to the right agents reliably across channels.",
    results: "Consistent, validated omnichannel routing across the products tested.",
    lessons: "Channel-specific edge cases (e.g. WhatsApp session windows) need dedicated routing checks.",
  },  {
    name: "OAC",
    brand: "adobe",
    kind: "Enterprise platform · UI + API",
    accent: "var(--indigo)",
    overview:
      "End-to-end quality ownership for a high-traffic enterprise surface, from requirement analysis through production validation.",
    challenges:
      "Complex multi-service flows and frequent releases demanded stable automation that could keep pace without flaking.",
    strategy:
      "Layered UI + API coverage with a Page Object framework, gated in CI so every merge is validated automatically.",
    tech: ["Playwright", "TypeScript", "REST", "CI/CD", "SQL"],
    testing: ["Functional", "Regression", "Smoke", "API"],
    coverage: "High UI + API regression coverage",
    responsibilities: [
      "Designed scalable UI + API automation",
      "Owned regression & smoke suites",
      "Release-gate validation in CI",
    ],
    impact: "Shifted quality left and shortened the feedback loop for every merge.",
    results: "Stable nightly runs, fewer escaped defects, faster sign-off.",
    lessons: "Reliable selectors and idempotent test data are what keep suites trustworthy at scale.",
  },
  {
    name: "Dawn",
    brand: "adobe",
    kind: "Product module · E2E automation",
    accent: "var(--violet)",
    overview:
      "Built the end-to-end and integration coverage for a customer-facing module with tight UX expectations.",
    challenges:
      "Cross-browser and cross-platform behaviour had to stay flow-consistent across every release.",
    strategy:
      "End-to-end journeys automated across browsers, with integration checks guarding service boundaries.",
    tech: ["Playwright", "Cross-browser", "POM", "GitHub"],
    testing: ["E2E", "Integration", "Cross-browser"],
    coverage: "Full critical-path E2E coverage",
    responsibilities: [
      "End-to-end & integration testing",
      "Cross-browser / cross-platform runs",
      "Bug investigation & RCA",
    ],
    impact: "Caught regressions before they reached users on any supported platform.",
    results: "Consistent behaviour across browsers with a hardened suite.",
    lessons: "Investing early in cross-browser parity pays back on every release.",
  },
  {
    name: "Yoda",
    brand: "adobe",
    kind: "Framework & tooling",
    accent: "var(--cyan)",
    overview:
      "Framework-focused work: reusable architecture, data-driven design and rich test reporting.",
    challenges:
      "Teams needed a common, low-friction way to write reliable tests fast.",
    strategy:
      "A hybrid, data-driven framework with reusable components, fixtures and actionable reporting.",
    tech: ["Framework design", "Data-driven", "Fixtures", "Reporting"],
    testing: ["Framework", "Data-driven", "Reporting"],
    coverage: "Reusable foundation for all squads",
    responsibilities: [
      "Hybrid & data-driven framework design",
      "Reusable utilities & fixtures",
      "Actionable test reporting",
    ],
    impact: "Lowered the barrier to authoring quality automation across squads.",
    results: "Faster onboarding and a shared, maintainable test foundation.",
    lessons: "A great framework is measured by how little new tests have to repeat.",
  },
  {
    name: "Roadmap",
    brand: "adobe",
    kind: "Planning surface · Functional QA",
    accent: "var(--emerald)",
    overview:
      "Functional, sanity and regression coverage for a planning-heavy surface with evolving requirements.",
    challenges:
      "Rapidly shifting requirements required tests that were resilient to change.",
    strategy:
      "Risk-based functional coverage backed by API and SQL validation to verify data end to end.",
    tech: ["Functional", "Regression", "Postman", "SQL"],
    testing: ["Functional", "Sanity", "API", "Database"],
    coverage: "Broad functional + data validation",
    responsibilities: [
      "Functional & sanity testing",
      "API validation with Postman",
      "Database verification with SQL",
    ],
    impact: "Kept quality steady while the product direction moved quickly.",
    results: "Dependable release validation despite frequent change.",
    lessons: "Risk-based prioritisation keeps coverage meaningful when scope shifts.",
  },
  {
    name: "SDOC",
    brand: "adobe",
    kind: "Document workflows · Integration",
    accent: "var(--pink)",
    overview:
      "Integration and system testing across document-centric workflows and their backing services.",
    challenges:
      "Multi-step document pipelines meant defects could hide deep in the flow.",
    strategy:
      "System + integration automation with API coverage and performance checks per release.",
    tech: ["Integration", "System", "API automation", "CI/CD"],
    testing: ["Integration", "System", "Performance"],
    coverage: "End-to-end pipeline coverage",
    responsibilities: [
      "Integration & system testing",
      "API automation & validation",
      "Performance / release validation",
    ],
    impact: "Surfaced deep pipeline issues early and validated each release.",
    results: "Reliable document workflows with automated safety nets.",
    lessons: "Deep pipelines need assertions at every hop, not just at the ends.",
  },
];

export const SKILLS: Record<
  string,
  { icon: any; items: [string, number][] }
> = {
  "Manual Testing": {
    icon: TestTube2,
    items: [
      ["Functional & Regression", 95],
      ["Smoke / Sanity / System", 92],
      ["End-to-End Testing", 93],
      ["Integration & UAT", 88],
      ["Cross-browser / Compatibility", 90],
      ["Exploratory & Accessibility", 82],
      ["Mobile Testing", 80],
      ["Security Testing (basic)", 68],
    ],
  },
  Automation: {
    icon: Code2,
    items: [
      ["Playwright", 94],
      ["Selenium", 80],
      ["TypeScript", 90],
      ["JavaScript", 90],
      ["Page Object Model", 92],
      ["Hybrid / Data-driven Framework", 88],
      ["Reusable Components", 90],
      ["Parallel Execution", 86],
      ["Test Reporting", 88],
    ],
  },
  API: {
    icon: Server,
    items: [
      ["Postman", 90],
      ["REST APIs", 90],
      ["API Automation", 88],
      ["API Validation", 88],
    ],
  },
  Performance: {
    icon: Activity,
    items: [
      ["Apache JMeter", 82],
      ["Load Testing", 80],
      ["Stress Testing", 78],
      ["Performance Analysis", 80],
    ],
  },
  Database: {
    icon: Database,
    items: [
      ["SQL", 86],
      ["Database Testing", 85],
      ["Backend Validation", 84],
    ],
  },
  DevOps: {
    icon: GitBranch,
    items: [
      ["Git & GitHub", 92],
      ["Azure DevOps", 84],
      ["Jenkins", 82],
      ["CI/CD Pipelines", 86],
    ],
  },
  Programming: {
    icon: Braces,
    items: [
      ["JavaScript", 90],
      ["TypeScript", 90],
      ["Java", 80],
      ["SQL", 86],
    ],
  },
};

export const AI_TOOLS = [
  { icon: Sparkles, title: "AI-generated test cases", desc: "Draft edge cases & suites from requirements, then curate." },
  { icon: Bug, title: "AI-assisted debugging", desc: "Faster triage and root-cause hypotheses on failing runs." },
  { icon: Code2, title: "AI-assisted automation", desc: "Scaffold Page Objects, selectors and utilities quickly." },
  { icon: Terminal, title: "Prompt engineering for QA", desc: "Reusable prompt patterns tuned for testing workflows." },
  { icon: FileText, title: "AI documentation", desc: "Auto-summarise test plans, reports and RCA notes." },
  { icon: Zap, title: "AI productivity", desc: "Automate the repetitive so focus stays on real risk." },
];
export const AI_STACK = ["Claude Opus 4.8", "Cursor", "ChatGPT Pro 5.5", "GitHub Copilot"];

export const FRAMEWORK = [
  { label: "Tests", icon: TestTube2, note: "Spec files describe behaviour" },
  { label: "Page Objects", icon: Layers, note: "Encapsulated UI interactions" },
  { label: "Utilities", icon: Cpu, note: "Reusable helpers & assertions" },
  { label: "Fixtures", icon: Boxes, note: "Setup, teardown & test data" },
  { label: "Configuration", icon: Terminal, note: "Environments & projects" },
  { label: "Reports", icon: LineChart, note: "HTML / trace artifacts" },
  { label: "CI/CD", icon: Rocket, note: "Gated pipeline execution" },
];

export const QA_PROCESS = [
  "Requirement Analysis", "Test Planning", "Test Design", "Automation",
  "Execution", "Bug Reporting", "Regression", "Release Validation",
];

export const ACHIEVEMENTS = [
  { icon: Award, title: "3+ Years Experience", desc: "Enterprise QA at Adobe" },
  { icon: Boxes, title: "Enterprise Projects", desc: "OAC, Dawn, Yoda, Roadmap, SDOC" },
  { icon: Layers, title: "Framework Expert", desc: "Scalable automation architecture" },
  { icon: Code2, title: "Playwright Specialist", desc: "UI + E2E automation at scale" },
  { icon: Sparkles, title: "AI-Powered QA", desc: "AI woven into the workflow" },
  { icon: Server, title: "API Testing Expert", desc: "REST automation & validation" },
  { icon: Activity, title: "Performance Testing", desc: "JMeter load & stress analysis" },
  { icon: Database, title: "Database Testing", desc: "SQL-backed backend validation" },
];

export const CERTS = [
  "ISTQB Foundation",
  "Playwright / Automation",
  "Azure / Cloud QA",
  "Performance Testing",
];

export const BRANDS: Record<
  string,
  { label: string; mark: string; tile: string; markColor: string; word: string; ring: string; tint: string }
> = {
  adobe: { label: "Adobe", mark: "A", tile: "linear-gradient(135deg,#fa0f00,#d40d00)", markColor: "#fff", word: "#ff7a73", ring: "rgba(250,15,0,.38)", tint: "rgba(250,15,0,.10)" },
  aws: { label: "Amazon", mark: "a", tile: "linear-gradient(135deg,#ff9900,#e67e00)", markColor: "#131a24", word: "#ffb84d", ring: "rgba(255,153,0,.4)", tint: "rgba(255,153,0,.10)" },
};

export const COURSES = [
  {
    title: "Full Stack SDET — Java & Selenium",
    org: "QSpiders",
    year: "2023",
    tags: ["Manual Testing", "SQL", "Java", "Selenium", "API Testing"],
  },
  {
    title: "Full Stack SDET — TypeScript & Playwright",
    org: "The Testing Academy",
    year: "2026",
    tags: ["JavaScript", "TypeScript", "Playwright", "Rest Assured", "Postman"],
  },
];
