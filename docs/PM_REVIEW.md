# Project Manager Review: Guardrails Studio

_Review date: 11 December 2026 · Reviewed version: commit `1820a20` · Technical detail: see [QUALITY_REVIEW.md](QUALITY_REVIEW.md)_

## 1. Status at a glance

| Area | Status | Why |
|---|---|---|
| Teaching content (5 pages) | 🟡 Built, not reviewed | Complete, but nobody has checked it against sources yet |
| Playground | 🟢 Works | Simple, runs in the browser, low risk |
| AI Tutor | 🟡 Partly verified | Blocking and error paths tested; **the normal answer path has never run with a real key** |
| Automated tests | 🔴 None | No regression safety net |
| Security for sharing | 🔴 Not ready | Key travels unencrypted on the network address; no rate limit |
| Source control | 🟢 Done | On GitHub |

**Overall:** fit for **a demo on your own laptop**. **Not ready** to share with students or deploy publicly.

## 2. Scope: what is and isn't in it

**In scope:** 5 teaching modules, the Playground, and an AI Tutor that uses each learner's own Groq key.

**Out of scope (not built):** user accounts, saved history, audit logging, MCP or tool integrations, multiple agents, an analytics dashboard, a hosted deployment.

**Risk level in plain words:** the AI only writes text. It cannot take actions or touch data, so the worst case is a wrong or poor answer, not real-world harm. That keeps the overall risk **low to medium**.

## 3. Risks (RAID view)

| # | Risk | Impact | Likelihood | Mitigation | Suggested owner |
|---|---|---|---|---|---|
| R1 | AI Tutor fails in front of a class (normal path untested) | High: live demo breaks | Medium | One test run with a real key before any session | QA |
| R2 | Learners' Groq keys exposed over Wi-Fi or in the browser | High: trust issue | Medium, if shared on a network | HTTPS deployment; "remember key" off by default | Dev |
| R3 | Inaccurate framework or incident content | Medium: credibility | Medium | Subject-expert review against official docs | Content owner |
| R4 | Guardrails can be bypassed by rephrasing | Low for a teaching app (and a useful teaching moment) | High | Document it as a known limitation | Dev + QA |
| R5 | Groq retires the default model | Medium: tutor stops working | Medium over time | Check the model list each term | Dev |
| R6 | No regression tests, so changes break things silently | Medium | High as the app grows | Add a basic automated suite | QA |

**Assumptions:** learners bring their own free Groq key; it runs on a trusted machine or a host with HTTPS.

**Dependencies:** Groq availability and its free-tier limits; the LangGraph and Next.js versions currently pinned.

## 4. Decisions needed

1. **How will it be used?** Laptop demo only, or students using a shared link? This decides whether R2 must be fixed first.
2. **Who signs off the content?** The subject expert, or a peer reviewer?
3. **Is "fails open" acceptable?** When the topic check can't read the model's reply, it lets the question through. That's fine for a teaching app, but someone should approve it explicitly.
4. **Quality bar for launch:** for example, "all paths pass, no known High risks open".

## 5. Plan to "ready to share"

Effort figures are rough estimates, not commitments.

| Phase | Work | Rough effort | Exit criterion |
|---|---|---|---|
| 1. Verify | Test the normal path with a real key, in all 4 teaching lenses | ~1 hour | Path works with at least 2 models |
| 2. Harden | HTTPS deployment (e.g. Vercel), "remember key" off by default, basic rate limit | ~half a day | No key sent unencrypted |
| 3. Test | Automated tests for the 5 routes through the pipeline plus injection variants | ~1 day | Tests run on every change |
| 4. Content review | Check framework details and incident facts | 1–2 days for the expert | Reviewer signs off |
| 5. Pilot | One small class session, collect feedback | 1 session | No blocking issues |

## 6. Measures to track after launch

- Share of tutor requests that succeed or fail, and why they fail.
- Average retries per answer (a sign of output quality).
- Learner feedback scores, and how many content corrections get raised.
- Time to fix when Groq or framework changes break something.

## 7. Recommendation

**Go for laptop demos now. No-go for public or student sharing** until R1 and R2 are closed: one test run plus an HTTPS deployment, roughly a day of work.
