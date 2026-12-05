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

## Weak spots tracker

| Area | Notes | Status |
|---|---|---|
| Python fundamentals | New language | Open |
| Follow the failure path to the end (who catches, what the user sees) | Homework 1 | Open |
