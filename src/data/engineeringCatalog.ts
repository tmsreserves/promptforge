import type { BaseTile, EngineeringState } from '../types/promptforge';

export const ENG_STACKS: BaseTile[] = [
  {
    id: 'ts_react_vite',
    label: 'TypeScript + React (Vite)',
    shortDesc: 'Modern interactive web apps',
    laymanAnalogy: 'The gold standard for fast, interactive websites and web tools with built-in typo-catching safety.',
    promptFragment: 'TypeScript 5 + React 19 + Vite with strict type checking and modular component boundaries',
    badge: 'Web',
  },
  {
    id: 'ts_nextjs',
    label: 'TypeScript + Next.js',
    shortDesc: 'Full-stack web + SEO + APIs',
    laymanAnalogy: 'Combines your website screens and server logic into one unified JavaScript/TypeScript project.',
    promptFragment: 'TypeScript + Next.js App Router with Server Components, typed API route handlers, and SSR/SEO support',
    badge: 'Full-Stack',
  },
  {
    id: 'python_fastapi',
    label: 'Python + FastAPI',
    shortDesc: 'APIs, data, and AI backends',
    laymanAnalogy: 'Clean, super-readable language that shines for AI integrations, automation scripts, and fast web APIs.',
    promptFragment: 'Python 3.12 + FastAPI with Pydantic v2 schema validation, async endpoints, and auto-generated OpenAPI docs',
    badge: 'Backend / AI',
  },
  {
    id: 'go_service',
    label: 'Go (Golang)',
    shortDesc: 'Blazing-fast reliable servers',
    laymanAnalogy: 'Built by Google for rock-solid services that handle huge traffic while using tiny server memory.',
    promptFragment: 'Go (Golang) using idiomatic standard library + structured logging, context cancellation, and clean dependency injection',
    badge: 'High Scale',
  },
  {
    id: 'rust_systems',
    label: 'Rust Systems / CLI',
    shortDesc: 'Zero-crash speed & memory safety',
    laymanAnalogy: 'Ultra-fast, bulletproof language for command-line tools, engines, and performance-critical apps.',
    promptFragment: 'Rust (2021+ edition) with strong ownership semantics, Result-based error handling (thiserror/anyhow), and zero unsafe blocks unless justified',
    badge: 'Systems',
  },
  {
    id: 'swift_mobile',
    label: 'Swift + SwiftUI',
    shortDesc: 'Native Apple iOS & macOS apps',
    laymanAnalogy: 'Apple’s own native toolkit so your iPhone or Mac app feels silky-smooth and 100% authentic.',
    promptFragment: 'Swift 6 + SwiftUI with MVVM state management, strict concurrency safety, and native Apple HIG patterns',
    badge: 'Apple Native',
  },
  {
    id: 'vanilla_web',
    label: 'Vanilla HTML / CSS / JS',
    shortDesc: 'Zero build step, runs anywhere',
    laymanAnalogy: 'Pure browser code with zero heavy frameworks—opens instantly anywhere and lasts forever.',
    promptFragment: 'Zero-dependency semantic HTML5, modern Vanilla CSS custom properties, and clean ES modules',
    badge: 'Lightweight',
  },
];

export const ENG_ARCHITECTURES: BaseTile[] = [
  {
    id: 'clean_monolith',
    label: 'Clean Modular Monolith',
    shortDesc: 'One repo, crisp internal walls',
    laymanAnalogy: 'Like a well-organized house under one roof—simple to deploy and debug, yet neatly separated by room.',
    promptFragment: 'Modular Monolith architecture: single deployable unit organized into strict domain modules with explicit interfaces and zero circular imports',
    badge: 'Recommended',
  },
  {
    id: 'local_first',
    label: 'Offline / Local-First',
    shortDesc: 'Instant speed, data stays on device',
    laymanAnalogy: 'Works on an airplane with zero lag—saves straight to your device first, with clean hooks to sync later.',
    promptFragment: 'Offline-first local architecture: deterministic client-side state, abstracted storage repository layer (localStorage/IndexedDB), and portable JSON import/export',
    badge: 'Zero Backend',
  },
  {
    id: 'serverless',
    label: 'Serverless / Cloud Functions',
    shortDesc: 'Pay-per-run, auto-scales to zero',
    laymanAnalogy: 'Like a motion-sensor light—wakes up instantly when users arrive and costs nothing when nobody is using it.',
    promptFragment: 'Stateless serverless API architecture designed for cold-start efficiency, idempotent handlers, and managed cloud scaling',
    badge: 'Cloud',
  },
  {
    id: 'microservices',
    label: 'Event-Driven Microservices',
    shortDesc: 'Independent services + queues',
    laymanAnalogy: 'Separate specialized teams passing sealed notes through a mailroom—built for huge multi-team systems.',
    promptFragment: 'Event-driven microservices with versioned service contracts, asynchronous message queues, dead-letter handling, and distributed tracing hooks',
    badge: 'Enterprise',
  },
  {
    id: 'static_jamstack',
    label: 'Static Site (JAMstack)',
    shortDesc: 'Pre-built HTML/CSS on a CDN',
    laymanAnalogy: 'Like printing crisp brochures ahead of time—nearly unhackable, dirt-cheap to host, and loads in milliseconds.',
    promptFragment: 'Pre-rendered static web architecture with zero runtime server dependencies, optimized assets, and CDN-friendly caching',
    badge: 'Fastest',
  },
  {
    id: 'cli_pipeline',
    label: 'Unix CLI / Pipeline Tool',
    shortDesc: 'Composable terminal utility',
    laymanAnalogy: 'A sharp Swiss-army tool you run from the command line that reads inputs, does one job brilliantly, and outputs clean data.',
    promptFragment: 'Composable CLI architecture supporting stdin/stdout piping, clear exit codes, --json machine output, and human-friendly help docs',
    badge: 'Automation',
  },
];

export const ENG_DATABASES: BaseTile[] = [
  {
    id: 'browser_local',
    label: 'Browser Storage (Offline)',
    shortDesc: 'LocalStorage / IndexedDB',
    laymanAnalogy: 'Saves everything privately inside the user’s own web browser—zero server setup or database fees.',
    promptFragment: 'Client-side persistence via versioned LocalStorage / IndexedDB repository abstraction with schema migration safety and JSON backup/restore',
  },
  {
    id: 'sqlite',
    label: 'SQLite (Single-File DB)',
    shortDesc: 'Zero-ops rock-solid SQL file',
    laymanAnalogy: 'A real industrial-strength database packed into one portable file—shockingly fast and effortless to back up.',
    promptFragment: 'SQLite with WAL mode enabled, foreign keys enforced, parameterized queries, and forward-only SQL migrations',
  },
  {
    id: 'postgres',
    label: 'PostgreSQL',
    shortDesc: 'Gold-standard relational database',
    laymanAnalogy: 'The trusted workhorse behind serious startups and banks—handles structured data, search, and JSON cleanly.',
    promptFragment: 'PostgreSQL with normalized relational schema, explicit indexes for hot queries, transactional integrity, and typed migration scripts',
  },
  {
    id: 'nosql_doc',
    label: 'Document NoSQL (Firestore)',
    shortDesc: 'Flexible real-time JSON docs',
    laymanAnalogy: 'Stores data like labeled folders of flexible JSON sheets—great for real-time apps and fast prototyping.',
    promptFragment: 'Document NoSQL data modeling optimized for primary read patterns, strict security rules, and predictable composite indexes',
  },
  {
    id: 'none_stateless',
    label: 'Stateless / No Database',
    shortDesc: 'Pure compute, zero stored data',
    laymanAnalogy: 'Processes inputs on the fly and forgets them immediately—maximum simplicity and privacy.',
    promptFragment: 'Completely stateless runtime with zero database persistence; all state flows cleanly through request parameters or file I/O',
  },
];

export const ENG_SECURITY: BaseTile[] = [
  {
    id: 'owasp_base',
    label: 'OWASP Web Security Baseline',
    shortDesc: 'Stops XSS, SQLi, CSRF & leaks',
    laymanAnalogy: 'Locks all the standard doors and windows so common hacker tricks bounce right off.',
    promptFragment: 'Strict input validation on all boundaries, parameterized queries, output escaping against XSS, safe CORS, and zero secrets in client bundles',
  },
  {
    id: 'rbac_auth',
    label: 'Role-Based Access (RBAC)',
    shortDesc: 'Admin / Editor / Viewer gates',
    laymanAnalogy: 'Gives each user only the keys for the exact rooms they are allowed to enter—never relies on hiding buttons.',
    promptFragment: 'Server-enforced Role-Based Access Control (RBAC) verifying object ownership and permissions on every mutation and read endpoint',
  },
  {
    id: 'oauth_passkey',
    label: 'OAuth / Passkey Sign-In',
    shortDesc: 'No risky custom password crypto',
    laymanAnalogy: 'Uses trusted modern sign-in (Google/GitHub/Passkeys) instead of storing fragile homemade passwords.',
    promptFragment: 'Delegated authentication via OAuth 2.0 / OIDC or WebAuthn Passkeys with HTTP-only Secure SameSite session cookies and CSRF protection',
  },
  {
    id: 'zero_telemetry',
    label: 'Privacy-First / Zero Telemetry',
    shortDesc: 'No tracking, local data ownership',
    laymanAnalogy: 'Never phones home or spies on users—their data stays strictly theirs.',
    promptFragment: 'Zero third-party trackers, zero silent analytics beacons, explicit user consent for any outbound network call, and easy full data export/delete',
  },
  {
    id: 'audit_rate',
    label: 'Rate Limiting & Audit Logs',
    shortDesc: 'Abuse shields + security trail',
    laymanAnalogy: 'Prevents bots from flooding your app and keeps a tamper-evident log of important account actions.',
    promptFragment: 'Per-user/IP rate limiting on sensitive routes, structured security audit logs without PII leakage, and graceful 429 retry headers',
  },
];

export const ENG_TESTING: BaseTile[] = [
  {
    id: 'unit_integration',
    label: 'Unit + Integration Tests',
    shortDesc: 'Verifies core logic & edge cases',
    laymanAnalogy: 'Automated safety checks that make sure new features never silently break old ones.',
    promptFragment: 'Write focused unit tests for core business logic and integration tests covering happy paths, boundary cases, and failure modes',
  },
  {
    id: 'e2e_flows',
    label: 'End-to-End User Flows',
    shortDesc: 'Real browser click-through checks',
    laymanAnalogy: 'Runs an automated robot through the real app like a human user to confirm everything actually works.',
    promptFragment: 'Verify critical end-to-end user journeys in a real browser environment with zero console errors or broken layouts',
  },
  {
    id: 'strict_types',
    label: 'Strict Types & Static Lint',
    shortDesc: 'Catches bugs before running code',
    laymanAnalogy: 'Acts like spellcheck for code—catches mismatched data types before a user ever hits a crash.',
    promptFragment: 'Enforce strict compiler checks (no implicit any, exhaustive switch guards) and clean lint/typecheck passes before completion',
  },
  {
    id: 'tdd_spec',
    label: 'Spec-First / Test-Driven',
    shortDesc: 'Define expected behavior first',
    laymanAnalogy: 'Writes the grading rubric before writing the essay so the code hits every requirement cleanly.',
    promptFragment: 'Draft concise behavioral acceptance criteria and failing test cases before implementing each domain module',
  },
];

export const ENG_RULES: BaseTile[] = [
  {
    id: 'plan_first',
    label: 'Plan Before Writing Code',
    shortDesc: 'Architecture outline first, then build',
    laymanAnalogy: 'Stops the AI from frantically writing messy spaghetti code—forces it to draw a clean blueprint first.',
    promptFragment: 'Before editing code, present a concise file-by-file architecture plan, key data structures, and tradeoffs; wait or proceed cleanly milestone-by-milestone',
  },
  {
    id: 'no_silent_fail',
    label: 'No Silent Swallowed Errors',
    shortDesc: 'Clear actionable failure messages',
    laymanAnalogy: 'Prevents bugs from hiding behind fake "everything is fine" screens—surfaces honest, helpful error states.',
    promptFragment: 'Never swallow exceptions silently or fake success states; handle errors explicitly with clear, actionable messages for users and logs',
  },
  {
    id: 'explain_plain',
    label: 'Explain Decisions in Plain English',
    shortDesc: 'Zero gatekeeping, teach as you go',
    laymanAnalogy: 'Makes the AI summarize what it built and why in clear everyday language so you always stay in control.',
    promptFragment: 'After each milestone, summarize what changed, why key architectural choices were made, and how to test it in clear, jargon-free English',
  },
  {
    id: 'small_modular',
    label: 'Small Clean Files (<300 lines)',
    shortDesc: 'Easy to read, easy to maintain',
    laymanAnalogy: 'Keeps code split into bite-sized, single-purpose files instead of one terrifying 2,000-line monster file.',
    promptFragment: 'Keep modules focused, composable, and readable; separate domain logic from UI presentation and avoid premature abstraction',
  },
  {
    id: 'no_placeholders',
    label: 'Production-Complete (No TODO Stubs)',
    shortDesc: 'Real working code, zero "// implement"',
    laymanAnalogy: 'Forbids the AI from getting lazy and leaving half-finished "// add logic here" comments.',
    promptFragment: 'Deliver complete, runnable implementations with zero "// TODO" stubs, mocked-out core flows, or skipped edge cases',
  },
];

export const DEFAULT_ENGINEERING_STATE: EngineeringState = {
  projectGoal: 'Build a fast, offline-friendly personal habit and deep-work tracker with streaks, focus timer, and portable backups',
  coreFeatures: 'Daily habit check-ins with streak counter, 25/50-min Pomodoro focus timer, weekly reflection view, and JSON export/import',
  experienceMode: 'vibe',
  stack: 'ts_react_vite',
  architecture: 'local_first',
  database: 'browser_local',
  security: ['owasp_base', 'zero_telemetry'],
  testing: ['unit_integration', 'strict_types'],
  rules: ['plan_first', 'no_silent_fail', 'explain_plain', 'no_placeholders'],
};

export const ENGINEERING_RECIPES: {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  patch: Partial<EngineeringState>;
}[] = [
  {
    id: 'solo_saas',
    title: 'Production SaaS MVP',
    subtitle: 'Next.js • Modular Monolith • PostgreSQL • RBAC',
    badge: 'SaaS',
    patch: {
      stack: 'ts_nextjs',
      architecture: 'clean_monolith',
      database: 'postgres',
      security: ['owasp_base', 'rbac_auth', 'oauth_passkey', 'audit_rate'],
      testing: ['unit_integration', 'e2e_flows', 'strict_types'],
      rules: ['plan_first', 'no_silent_fail', 'small_modular', 'no_placeholders'],
    },
  },
  {
    id: 'privacy_local',
    title: 'Offline Privacy Tool',
    subtitle: 'React + Vite • Local-First • Browser Storage',
    badge: 'Offline',
    patch: {
      stack: 'ts_react_vite',
      architecture: 'local_first',
      database: 'browser_local',
      security: ['owasp_base', 'zero_telemetry'],
      testing: ['unit_integration', 'strict_types'],
      rules: ['plan_first', 'explain_plain', 'small_modular', 'no_placeholders'],
    },
  },
  {
    id: 'ai_backend',
    title: 'Python AI API Service',
    subtitle: 'FastAPI • Modular Monolith • SQLite/Postgres',
    badge: 'API / AI',
    patch: {
      stack: 'python_fastapi',
      architecture: 'clean_monolith',
      database: 'postgres',
      security: ['owasp_base', 'audit_rate'],
      testing: ['unit_integration', 'strict_types'],
      rules: ['plan_first', 'no_silent_fail', 'small_modular', 'no_placeholders'],
    },
  },
  {
    id: 'rust_cli',
    title: 'Fast Local CLI Utility',
    subtitle: 'Rust • Unix Pipeline • Zero Database',
    badge: 'CLI',
    patch: {
      stack: 'rust_systems',
      architecture: 'cli_pipeline',
      database: 'none_stateless',
      security: ['zero_telemetry'],
      testing: ['unit_integration', 'tdd_spec'],
      rules: ['plan_first', 'no_silent_fail', 'no_placeholders'],
    },
  },
];
