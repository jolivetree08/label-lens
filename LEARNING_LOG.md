# Learning Log

One entry per session: what I learned, what I struggled with, open questions. Weak spots are tracked at the bottom.

## 2026-12-05 — Session 1: Discovery

**Learned**
- How the work AI stack is shaped end to end (browser → gateway → AI service → LLM, streamed back), conceptually.
- LangGraph = state machine: state + nodes returning partial updates + reducers + (conditional) edges + checkpointer.
- The agent loop at JSON level: the model returns `tool_use` blocks; my code runs the tool, appends a `tool_result`,
  calls the model again, until `stop_reason == "end_turn"`. The model never executes anything.
- Homework: traced a table tool call through the graph.

**Homework review**
- ✅ Routing: correct. After the agent node, if the last AI message has tool calls → tools node; otherwise the graph
  goes to END and the agent's last message *is* the final answer.
- ⚠️ Wrong cell count: half right. The tools node does emit `TOOL_CALL_ERROR` — but then it **re-raises**, so the
  whole run fails (`RUN_ERROR`), the turn's checkpoints are rolled back, and the user gets an error instead of a table.
  The model never learns what it did wrong. Missing piece: *what happens after the error*.
- Lesson: a validation error from model-generated arguments can be **returned to the model** as an error
  `tool_result` ("row 3 has 4 cells, expected 5") so it can self-correct on the next loop iteration. Fail the run vs.
  feed the error back is a design decision — we'll make it explicitly in Label Lens.

**Struggled with**
- Python is new — idioms (async/await, `partial`, Pydantic validators) need explanation as they appear.

**Open questions**
- Budget for LLM APIs / can this be done for free? (answered in session 1)

## 2026-12-05 — Session 2: Week 1 · React rendering model (render lab)

**Built**
- Next.js 16 app scaffolded in `web/` (App Router, TS, Tailwind) on `feature/1-web-scaffold`; `.gitattributes`
  normalises line endings to LF.
- `web/app/lab/renders/page.tsx`: a lab page that logs every component render.

**Learned**
- **Routing is the folder tree.** `app/page.tsx` → `/`, `app/lab/renders/page.tsx` → `/lab/renders`. Only special
  file names (`page`, `layout`, `route`…) become routes; `_folder` is private (never a URL). `layout.tsx` ≈ the
  app shell with `<router-outlet>`.
- **Render = React calls the component function.** When a component's state changes, React re-renders it **and all
  its descendants**, even a child with no props (`Title` logged on every +1). The DOM is only touched where the
  output differs. Angular `OnPush`/signals would skip `Title`; React needs `React.memo` or the React Compiler.
- **State is a snapshot.** Inside one render `count` is a constant. `setCount(x)` doesn't change it — it asks for a
  new render.
- **Updates are queued and batched.** All `setCount` calls in one event → **one** re-render. A plain value enqueues
  "replace with X" (computed from the snapshot); an updater `c => c + 1` enqueues an instruction that React feeds
  with the result of the previous queue entry. Intermediate values never reach the screen.
  Example: from 0, `count+5` → `c=>c+1` → `42` → `c=>c*2` = `0 → 5 → 6 → 42 → 84`, one render.
  Rule: **new state depends on old state → use the updater.** (≈ `signal.set` vs `signal.update`.)
- **Strict Mode (dev only)** calls render twice on purpose to expose impure renders. Renders must be pure
  (no side effects, same props/state → same output).
- **`'use client'` ≠ browser-only.** It means "this code is also shipped to the browser". First load: rendered on
  the server for HTML (terminal log) → hydrated in the browser (handlers attached) → later re-renders are
  browser-only. Components without it are Server Components (next session).

**Struggled with**
- Explaining *why*, not *what*: "Title logs because the function is called" is circular — the cause is the parent
  re-render + React not checking props by default.
- First guess on the queue: thought an updater after `count + 5` would read the snapshot (it reads the queue).

**Open questions**
- None open — next: Server vs Client Components, then data fetching.

### Python drill d001 — first unique character (first Python program)

**Thinking path:** first idea compared neighbours → broke on `"aba"` (it assumes repeats are adjacent). Restated the
question as "how many times does this char appear in the *whole* string?" → brute force: `i` picks a position,
`j` sweeps **0..n-1** (behind and ahead; starting `j` at `i+1` misses earlier repeats) → O(n²) time, O(1) space.
Optimised by removing repeated counting → two passes with a dictionary → **O(n) time, O(k) space** (k = distinct
characters ≤ n; O(1) if the alphabet is fixed).

**How `counts.get(ch, 0)` builds the counts** — for `"AABA"`:

| Iteration | Character | `get(ch, 0)` | New count |
|---|---|---|---|
| 1 | A | 0 | 1 |
| 2 | A | 1 | 2 |
| 3 | B | 0 | 1 |
| 4 | A | 2 | 3 |

`get(key, default)` returns the stored value, or the default when the key isn't there yet — so the first sighting
starts from 0 instead of raising `KeyError` (like `TryGetValue` with a fallback).

**How the second pass finds the answer**
1. Read the first character of the string.
2. Look up its count in the dictionary.
3. If the count isn't 1, move to the next character.
4. As soon as a count is 1, return that index.
5. Stop searching — the rest is never checked (early exit).

The dictionary says **how many times** a character appears; the original string says **which one comes first**
(dictionaries don't carry "first position" by themselves — that's why the second pass walks the string, not the dict).

**Review lessons:** `assert f(x)` only checks truthiness — `0` is falsy, so it fails on a correct index 0 and passes
on a wrong 5; always compare (`== 3`). Edge cases come from categories: size extremes, position extremes (answer at
index 0 / last), all-same / all-different, character kinds (case, accents). A pure function returns, it doesn't print.

**Python learned:** `def` + type hints, `:` + indentation as blocks, `dict[str, int]`, `for … in`,
`enumerate` for (index, value), `assert`, f-strings `f"{x}"`, `pass` as a placeholder.

## Weak spots tracker

| Area | Notes | Status |
|---|---|---|
| Python fundamentals | New language | Open |
| Follow the failure path to the end (who catches, what the user sees) | Homework 1 | Open |
| State the cause, not the symptom ("why did it run?", not "it ran") | Session 2 | Open |
| React state queue / snapshot semantics | Session 2 quiz: final answer right, intermediate step wrong | Improving |
