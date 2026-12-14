# Label Lens

**A drug-label research copilot.** Ask a question about a medicine and get an answer built *only* from official drug
labels, with every claim cited to the label section and version it came from.

> Educational reference, **not medical advice**. Label Lens explains what a label says; it does not tell anyone how
> to take a medicine, and personal dosing questions are refused.

Built in public as a 12-week learning project: Next.js + React on the front, Python + FastAPI on the back, and an AI
layer written below the SDK level (retrieval, citations, a hand-written agent loop, evals).

## Status

Early: **week 1 of 12.** What works today and what is planned are kept separate on purpose.

| | Feature | State |
|---|---|---|
| ✅ | `/labels` — browse 20 real openFDA drug labels, boxed-warning badge, favourite toggle | Works locally |
| ✅ | Server/client split: label data is read and cached on the server; only ids reach the browser | Works locally |
| ✅ | Secret scanning on every commit (gitleaks pre-commit hook) | Works |
| 🔜 | Label detail page with sections, search, comparison table | Weeks 2–4 |
| 🔜 | Chat with streamed answers and tool calls (AI SDK) | Weeks 4–6 |
| 🔜 | FastAPI backend, openFDA ingestion into Postgres + pgvector | Weeks 6–8 |
| 🔜 | Hybrid search, server-verified citations, agent tools, own MCP server, evals in CI | Weeks 8–10 |
| 🔜 | Public deploy with rate limiting and a spend cap | Weeks 10–12 |

## Run it locally

Requirements: Node.js 24+ and pnpm 10 (`corepack enable` gives you the pinned version).

```bash
git clone https://github.com/jolivetree08/label-lens.git
cd label-lens/web
pnpm install
pnpm dev
```

Open <http://localhost:3000/labels>. No API keys or database are needed yet: the page reads a committed fixture.

Other scripts (run inside `web/`): `pnpm build`, `pnpm lint`, `pnpm format:check`.

## How it works today

```
web/data/labels.json      20 public openFDA labels (trimmed to key fields + sections)
        │  read on the server only (import "server-only")
web/lib/labels.ts         getLabels() — the data layer
        │
web/app/labels/           Server Components render the list; result cached with "use cache"
        └─ favourite-button.tsx   the only Client Component — receives just the label id
```

The page is prerendered at build time, so the 685 KB of label text never ships to the browser; only the rendered
list and the ids the favourite buttons need do.

## Planned architecture

```
Next.js (App Router, AI SDK UI)  ──stream──▶  FastAPI (agent loop, tools)  ──▶  Postgres + pgvector
                                                    │                              (labels, chunks,
                                                    ├─▶ LLM providers (≥2, own abstraction)   embeddings)
                                                    └─▶ openFDA / RxNorm public APIs
```

- **Retrieval:** section-aware chunks, embeddings + Postgres full-text, merged with reciprocal rank fusion.
- **Citations:** the server checks that every cited chunk was actually retrieved; anything else is stripped and counted.
- **Agent tools:** `search_labels`, `get_section`, `compare_labels`, `adverse_event_counts` (FAERS), `resolve_drug`.
- **Guardrails:** model output treated as untrusted, sanitised rendering, refusal of unsafe requests, a
  prompt-injection red-team set.
- **Evals:** golden set for retrieval recall@k, citation precision, faithfulness and refusal accuracy, run in CI.

## Data

Public sources only: [openFDA](https://open.fda.gov/) drug labels and adverse-event reports (FAERS), RxNorm, and
later EMA public documents. No real patient data, ever. openFDA data is provided by the U.S. FDA and is not a
substitute for professional medical judgement.

## Stack

Next.js 16 · React 19 · TypeScript · Tailwind · Python · FastAPI · Pydantic · PostgreSQL + pgvector · pnpm · uv

## Conventions

Conventional Commits, one GitHub issue per change, PRs into `main`, design notes for non-trivial features in
`docs/design/`, ADRs for durable decisions in `docs/adr/`.

## License

Code: [MIT](LICENSE). Drug-label data comes from openFDA and keeps its own terms.
