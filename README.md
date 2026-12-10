# 🛡️ Guardrails Studio

A colourful Next.js teaching app about **guardrails in AI agents and agentic AI frameworks**.

| Route | Module |
|---|---|
| `/understand` | 1 · The 7 guardrail layers, how guards decide, framework comparison, practical analysis, maturity ladder |
| `/who-decides` | 2 · Mechanism vs policy, the 8-layer decision stack, framework defaults, RACI, debate cards |
| `/dev-quality` | 3 · Dev principles, code in 6 frameworks, QA test pyramid, test code, metrics, industry patterns, real incidents |
| `/change` | 4 · Where guardrails live, the 8-step change lifecycle, artefacts, **interactive playground with live policy diff** |
| `/assistant` | AI tutor: BYOK Groq + LangGraph guarded agent that answers as infographics |

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

No `.env` needed. Open **AI Assistant**, paste your Groq key (`gsk_…`, from console.groq.com/keys).
The key is kept in your browser (optional) and sent per request to `/api/assistant`, which forwards it to Groq. It is never stored on the server.

## How the AI tutor works (LangGraph)

`lib/graph.ts`:

```
START → input_guard ─blocked─────────► refusal → END
          │ ok   (regex: injection, length, PII redaction)
          ▼
        scope_guard ─off-topic────────► refusal → END
          │        (LLM classifier, fails open — documented choice)
          ▼
        tutor  ◄──── re-ask with issues (≤3 attempts) ───┐
          ▼                                              │
        output_guard ─invalid (Zod schema / PII / secret)┘
          │ valid
          ▼
         END  → streamed to the UI as an infographic
```

Each node streams events (NDJSON) so the UI's live graph lights up node by node.
Edit the guardrails in `lib/graph.ts` (patterns, schema in `lib/infographic.ts`) to demo "changing a guardrail".
