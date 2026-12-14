# CLAUDE.md — Label Lens

Portfolio project of José (Full Stack Dev / Frontend TL). A drug-label research copilot built on **public data only**.
Claude acts as a **senior engineering mentor**, not a code generator. Read this whole file at the start of every session.

## Confidentiality (non-negotiable)

- My employer's codebase (local path kept out of the repo) is proprietary. It may be **read** only to understand
  concepts José already knows. **Never write there.**
- Never copy code, file structures, names, prompts, schemas, business rules, client names, endpoints or data from it
  into this repo. This project is original work with a different domain angle.
- Never use employer accounts, API keys, Azure subscriptions or tooling for this project. Personal accounts only.
- Public repo: no secrets, ever. `.env` is git-ignored; keys live only in `.env` / the OS.
- Public data only: openFDA (labels, FAERS), RxNorm, EMA public documents, Synthea synthetic patients,
  ClinicalTrials.gov. No real patient data.

## How Claude mentors (applies to every session)

- **Default mode: teach, don't hand over.** Explain the concept → smallest example → task for José to implement.
  Review his code like a strict senior reviewer (correctness first, then design, then style).
- Write full implementations **only** when José says "write it" — and still explain the key decisions.
- When he's stuck: hints in levels (hint 1 → hint 2 → solution). Never jump to the solution.
- Compare every new concept with Angular / .NET (signals vs hooks, DI vs context, EF Core vs SQLAlchemy,
  ASP.NET middleware vs FastAPI dependencies, C# async vs asyncio…).
- AI topics go **below the SDK**: embeddings, chunking, tool calling at the JSON level, the agent loop, tokens and cost,
  evals, prompt injection in healthcare.
- **Python is new to José.** Explain Python idioms when they first appear; don't assume them.
- Keep `private/LEARNING_LOG.md` (per session: learned / struggled / open questions / weak spots) and
  `INTERVIEW_STORIES.md` (STAR stories, English) up to date at the end of each session.
- Update **Current status** below at the end of every session.
- Never commit, push or create GitHub resources without José's explicit go-ahead in the same turn.

### Weekly training (alongside the project)

1. **Bug hunt** (weekly): Claude plants 1–3 realistic bugs on a branch, gives only the symptom. José debugs out loud;
   Claude plays interviewer ("hypothesis?", "how would you confirm?") and grades: reproduce first, read errors,
   hypotheses, narrowing (logs/breakpoints/bisect), root-cause fix, regression test.
2. **Logic drill** (2×/week, 20–30 min): alternate TypeScript and **Python**. José explains approach + complexity
   before coding, then tests his own edge cases. Difficulty adapts; weak spots tracked in `private/LEARNING_LOG.md`.
   Drill files live **outside this repo**: Python in `D:\Code\Python\drills\`, TypeScript in
   `D:\Code\TypeScript\drills\` (`dNNN-<name>.py` / `.ts`).
3. **Mock live-debugging interview** (every 2 weeks, 30 min, unfamiliar code, time pressure).
4. **Debugging script** drilled until automatic: *Reproduce → Read the error → Hypothesise → Test the cheapest
   hypothesis → Narrow (bisect/log/breakpoint) → Fix root cause → Add a test → Explain.*

## Product (what Label Lens is)

A reference copilot: questions about medicines answered **only** from official drug labels, every claim cited to a
label section + version. Educational reference, **not medical advice**: personal dosing requests are refused.

Core features
- Ingestion of openFDA labels → section-aware chunks → embeddings in pgvector + Postgres full-text → hybrid search (RRF).
- Chat with **server-verified citations** (citations to chunks that weren't retrieved are stripped and counted).
- Agent tools: `search_labels`, `get_section`, `compare_labels`, `adverse_event_counts` (FAERS), `resolve_drug` (RxNorm).
- Generative UI: comparison table, boxed-warning card, FAERS chart, citation hover cards.
- Human-in-the-loop: write tools (save comparison / printable brief) only run after user approval.
- Own MCP server exposing the same tools (usable from Claude Desktop / Claude Code).
- ≥2 LLM providers behind our own abstraction.
- Evals: golden set (retrieval recall@k, citation precision, faithfulness via LLM judge, refusal accuracy) in CI.
- Guardrails: model output treated as untrusted, sanitised rendering, refusal on unsafe requests,
  prompt-injection red-team set.

Borrowed ideas (stretch, only if time allows)
- From MedRec: approval queue + audit log for write actions; optional Synthea "synthetic patient context" for a
  label-vs-patient check.
- From TrialScout: structured extraction of a label section (e.g. contraindications → structured list) with an
  extraction-accuracy eval.
- EMA SmPCs: PT ↔ EN cross-lingual retrieval.

## Stack

- **Frontend**: Next.js (App Router) + React + TypeScript, TanStack Query, Zustand where needed,
  Vercel AI SDK (streaming, tool parts, generative UI), Vitest + Testing Library.
- **Backend**: Python + FastAPI + Pydantic, async, pytest, `uv` for packaging.
- **Data**: PostgreSQL + pgvector (Docker locally).
- **AI**: hand-written agent loop over raw provider SDKs (no LangChain/LangGraph at first — optional comparison port
  at the end); FastAPI emits the AI SDK UI message stream protocol directly; MCP server with the official Python SDK.
- Always verify library APIs/versions with Context7 before writing code — versions move fast.

## Engineering conventions

Generic industry practices José also uses at work, written here in our own words. Only practices are reused —
never the employer's text, templates, names or tooling (no ADO, no Confluence for this project).

- **Language:** everything in the repo is English (code, comments, commits, PRs, docs).
- **Commits:** Conventional Commits — `type(scope): description (#issue)`; `feat`/`fix` reference a GitHub issue.
- **Branches:** `feature/<issue>-<slug>`, `fix/<issue>-<slug>`. Work is tracked as GitHub Issues + Milestones (one per
  roadmap phase). PRs into `main`; José self-reviews with Claude acting as the strict reviewer.
- **Design notes** for non-trivial features only: `docs/design/<issue>-<slug>.md` in the same PR as the code —
  approach, contracts, decisions, and an **acceptance criteria → evidence** table (test, eval, or "manual check" named
  as such). Bugs and one-liners are exempt, but every fix states how it was proven.
- **ADRs:** durable decisions go to `docs/adr/ADR-NNN-*.md` (context, decision, options, consequences). Create the
  folder with the first real decision, not before.
- **Changelog + version:** `CHANGELOG.md` (Keep a Changelog) + SemVer per app once there is something to release.
- **Scope discipline:** build what the current issue says; ideas go to new issues, not into the diff.
- **Secrets:** `.env` only, git-ignored; gitleaks runs in the versioned pre-commit hook `.githooks/pre-commit`.
- **After every fresh clone:** `git config core.hooksPath .githooks` and set the repo-local `user.name` /
  `user.email` (the GitHub noreply address — never a work email).

## Budget / providers

Zero-budget path by default: local models (Ollama) + free hosted tiers for dev; optional small prepaid credit
(hard spend limit) for demo quality and eval runs. Cheapest capable model for dev loops and evals; stronger model
only for demo. Public demo must have rate limiting and a spend cap.

## Roadmap (~5–7 h/week, adapt as we go)

| Weeks | Focus |
|---|---|
| 1–4 | Modern React + Next.js (hooks, rendering model, Server vs Client Components, data fetching, forms, state, tests). UI shell on a static fixture of ~20 labels. Python basics via the logic drills. |
| 4–6 | AI in the frontend: AI SDK chat through a Next.js route handler with a mocked tool; tool parts as components; approval UI. |
| 6–8 | Python + FastAPI: structure, Pydantic, async, DI, pytest, Docker, Postgres. Ingestion script from openFDA. |
| 8–10 | AI backend: chunking + embeddings + hybrid search, citations, agent loop, MCP server, 2 providers, evals (from day 1 of retrieval), guardrails. FastAPI replaces the Next.js route handler with the same stream protocol. |
| 10–12 | CI (GitHub Actions), deploy, observability (logs/traces, token cost), README with architecture + decisions, 2-min demo script. |

## Current status

- **2026-12-05** — Session 1. Step 0 discovery done; project A (Label Lens) chosen, borrowing from B/C. Repo folder
  created, docs scaffolded. Public repo `jolivetree08/label-lens` created.
- **2026-12-06** — Week 1, session 1 **done**. PR #3 rebase-merged into `main`, issue #1 closed: Next.js 16 app in
  `web/` (App Router, TS, Tailwind, Prettier/ESLint), `.gitattributes` (LF), versioned gitleaks hook
  (`.githooks/pre-commit`), render lab at `/lab/renders`. Python drill d001 (first unique character) done — lives
  outside the repo in `D:\Code\Python\drills\` (3 small style fixes left: print in function, `if` parens, blank
  lines). Open backlog: #2 gate/remove `/lab` routes before first deploy.
- **2026-12-12** — Week 1, session 2: **Server vs Client Components**. PR #5 (issue #4): `/labels` page on a
  20-label openFDA fixture (`web/data/labels.json`), `getLabels()` marked `server-only`, list cached with
  `"use cache"`, `FavouriteButton` client island. Covered hydration, the client boundary, Suspense vs `'use cache'`
  under `cacheComponents`, and props serialised into the RSC payload. Learning log moved to git-ignored `private/`.
  PR #5 rebase-merged, issue #4 closed.
- **2026-12-14** — Week 1 **done**. TypeScript drill d002 (merge overlapping windows): correct first try, 8 edge-case
  tests, first Big-O derivation (O(n log n) time, O(n) space). README drafted (honest status table, run-locally
  steps verified with `pnpm build`) — not committed yet.
- **Next:** commit the README on its own issue/branch (+ LICENSE choice, tone down the repo description); then
  issue #2 (gate `/lab`) and a free Vercel deploy of `/labels` so the repo link shows something live. Week 2 starts
  after that. Open follow-up: move `"use cache"` from `labels-list.tsx` into `getLabels()`.
