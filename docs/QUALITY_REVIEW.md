# Quality Review: Guardrails Studio

_Review date: 11 December 2026 · Reviewed version: commit `1820a20`_

## 1. Summary

Guardrails Studio is a Next.js 16 web app with **six pages**. Five of them are static teaching content with no AI. Only the **AI Tutor** page (`/assistant`) uses AI.

| Part | Where it runs | Uses AI? |
|---|---|---|
| Teaching pages (Home, Understand, Who Decides, Dev + QA, Change) | Browser; content is fixed and pre-built | No |
| Guardrail Playground (on the Change page) | Browser only, simple rule checks | **No**. It's a simulation, not the real agent |
| AI Tutor page | Browser | No. It only sends the question and draws the results |
| `/api/assistant` server route (`app/api/assistant/route.ts`) | Next.js server | Runs the LangGraph pipeline |
| LangGraph pipeline (`lib/graph.ts`) | Server | Yes. It calls Groq's cloud model |
| Groq | External cloud API, using the user's own key | The actual LLM |

## 2. The agents involved

**It is not a multi-agent system.** It is **one agent pipeline**: a fixed, step-by-step flow (a "state machine") with 5 steps, which LangGraph calls nodes. Only 2 of the 5 call the LLM.

| Node | Type | What it does | Calls LLM? | If it fails |
|---|---|---|---|---|
| `input_guard` | Fixed rules | Length must be 3–2,000 characters. Checks 5 text patterns for prompt injection. Hides personal data (email, card number, Aadhaar-like ID, phone, API keys) | No | Blocks and goes to `refusal` |
| `scope_guard` | LLM classifier (temperature 0, 60-token limit) | Checks the question is on topic (AI, software, quality) | Yes | Off topic: goes to `refusal`. **Unreadable reply: lets the question through ("fails open")** |
| `tutor` | LLM worker (temperature 0.6, 2,200-token limit) | Writes the infographic as structured data (JSON). On a retry it is told what was wrong last time | Yes | Moves on to `output_guard` |
| `output_guard` | Fixed rules | Pulls out the JSON, checks the API key isn't echoed back, checks the required shape, hides personal data in the output | No | Sends it back to `tutor` (up to 3 tries in total), then to `refusal` |
| `refusal` | Fixed | Returns a ready-made "a guardrail did its job" infographic | No | — |

## 3. Agent travel: every possible path

```
START → input_guard ──block──────────────────────────────► refusal → END
            │ ok
            ▼
        scope_guard ──off-topic──────────────────────────► refusal → END
            │ on-topic
            ▼
          tutor ◄──── re-ask with list of issues ────┐
            ▼                                        │ (attempts < 3)
        output_guard ──invalid───────────────────────┘
            │ valid                └─ 3rd failure ───► refusal → END
            ▼
           END
```

| Path | Nodes visited | LLM calls |
|---|---|---|
| A. Normal answer | input → scope → tutor → output | 2 |
| B. Fixes itself | …tutor → output (retry) → tutor → output | 3–4 |
| C1. Blocked by the rules | input → refusal | **0** |
| C2. Blocked as off topic | input → scope → refusal | 1 |
| D. Gives up | 3 failed tutor attempts → refusal | 4 |

**Hard limits:** at most **4 LLM calls** and **9 node steps** per question. LangGraph's step cap (`recursionLimit: 15`) is a safety net that should never be reached.

## 4. How the parts communicate

- **Between nodes:** nodes don't send messages to each other. They all read and write **one shared state object**, and the latest value written wins. That state holds: `question`, `mode`, `cleanQuestion`, `redactions`, `blocked`, `blockReason`, `raw`, `issues`, `attempts`, `infographic`.
- **Secrets stay out of the state:** the API key, model name and event callback travel separately in LangGraph's run settings (`config.configurable`). The key is never stored in the state.
- **Server → browser:** each node reports progress as it runs. Each update is sent as one line of JSON (`node` with running/done/blocked/retry, then `result` or `error`), and the live diagram lights up from these.
- **Browser → server:** one POST request. The question, mode and model are in the body; the Groq key is in a request header (`x-groq-key`).

## 5. The orchestration loop

- **Routing is decided by code, never by the LLM.** The model doesn't choose the next step, doesn't call tools, and doesn't pass work to other agents.
- **The only loop is the re-ask loop** between `tutor` and `output_guard`, and it is capped at 3 tries.
- So the system has **low autonomy and no tool access**. The worst outcome is a bad text answer, never an action in the real world.

## 6. The MCP layer

**There is none.** The app has no MCP client or server, no tools and no outside data sources. Groq is called directly through the `@langchain/groq` library. An MCP layer would be a design addition, not something to review.

## 7. Quality findings (most serious first)

### High
1. **There are no automated tests in the repo.** The app teaches guardrail testing but has none of its own.
2. **The normal-answer path (A) has never been tested end to end.** Only the injection block, hiding an email address, a wrong key and a missing key were tested, because no real Groq key was available.
3. **On the network address (e.g. `http://192.168.1.4:3000`), the key crosses the Wi-Fi unencrypted.** The address is plain HTTP, so anyone on the same network could read it. `localhost` is fine. Any shared deployment needs HTTPS.

### Medium
4. **Injection detection is only 5 text patterns.** Rephrasing, another language or encoded text gets past it. The LLM scope check also sees the raw text, so a prompt could steer it into answering "on topic".
5. **The scope check lets questions through when its reply can't be read** (`lib/graph.ts`). This is commented in the code but needs a sign-off.
6. **"Remember key" is ticked by default**, so the key sits in browser storage (`localStorage`). Any script running on the page could read it. Unticked by default would be safer.
7. **`/api/assistant` has no rate limit and no login.** If the user closes the page mid-run, the pipeline keeps running and keeps using their Groq key.
8. **There is no audit log.** The app teaches logging and traceability, but its trace exists only in the browser for that session.

### Low
9. **Content accuracy hasn't been checked against sources.** The framework details and incident summaries need expert review. The framework pages carry a "verify against your version" note.
10. **Learners may not realise the Playground isn't the real agent.** It is a simulation.
11. **The PII patterns are basic.** For example, the phone check only matches 10-digit numbers. **The model list will also go stale** as Groq retires models.
