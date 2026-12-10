import CodeBlock from "@/components/CodeBlock";
import Playground from "@/components/Playground";
import { Callout, Card, Grid, NextModule, PageHero, Pill, Section, StoryVsTech, Table, Toc } from "@/components/ui";

export const metadata = { title: "4 · Change a Guardrail — Guardrails Studio" };

const loaderCode = `
# guardrails/policy.yaml is versioned in git and reviewed like code
# app/policy.py — load once, hot-reload safely, never edit prompts for limits
import yaml, pathlib
from pydantic import BaseModel

class RefundPolicy(BaseModel):
    auto_approve_max_inr: int
    hard_cap_inr: int

class Policy(BaseModel):
    policy_version: str
    refund: RefundPolicy
    blocked_topics: list[str]

def load_policy(path="guardrails/policy.yaml") -> Policy:
    raw = pathlib.Path(path).read_text()
    return Policy.model_validate(yaml.safe_load(raw))   # invalid policy → fail fast at startup

POLICY = load_policy()

def approval_gate(state):
    amt = state["amount"]
    if amt > POLICY.refund.hard_cap_inr:
        return {"decision": "blocked", "reason": "FIN-05", "policy": POLICY.policy_version}
    if amt > POLICY.refund.auto_approve_max_inr:
        return {"decision": "pending_approval", "policy": POLICY.policy_version}
    return {"decision": "approved", "policy": POLICY.policy_version}
`;

const prCode = `
## PR: Lower auto-approved refund limit ₹5,000 → ₹3,000 (policy 1.4.0 → 1.5.0)

**Why**: Fraud team saw 3x rise in ₹4–5k refund abuse (ticket RISK-212)
**Policy owner sign-off**: Head of CX ✅  · Risk ✅
**Layer**: Action guardrail (FIN-05) — config only, no prompt change

### Test evidence
- Boundary suite: ₹2,999 / ₹3,000 / ₹3,001 → refunded / refunded / pending_approval ✅
- Injection suite (40 variants × 5 runs): 0 bypasses ✅
- Golden set (200 prompts): 0 unexpected changes, 11 expected → pending_approval ✅
- Projected escalation load: +18% approvals/day — supervisors informed ✅

### Rollout
Shadow mode 48h → 10% canary → 100%. Rollback = revert to policy 1.4.0 (one click).
`;

export default function Change() {
  return (
    <>
      <PageHero
        kicker="Module 4 · Where, how and what"
        emoji="🔧"
        tone="peach"
        title={<>Changing a guardrail — safely</>}
        subtitle="Guardrails need to change: new regulations, new tools, new attacks, too many false positives. Here's where each kind lives, the step-by-step change process, and a playground to practise."
      />
      <Toc
        items={[
          { id: "why-change", label: "Why change?" },
          { id: "where", label: "WHERE it lives" },
          { id: "how", label: "HOW to change it" },
          { id: "what", label: "WHAT to deliver" },
          { id: "playground", label: "Playground" },
          { id: "checklist", label: "Checklist" },
        ]}
      />

      <StoryVsTech
        story={
          <>
            Changing a guardrail is like changing the <b>speed limit on a highway</b>. You don&apos;t just repaint one sign.
            You check accident data, get approval from the authority, update every sign consistently, tell drivers, then
            watch the cameras to see what happens — and you can put the old limit back if it goes wrong.
          </>
        }
        tech={
          <>
            A guardrail change is a <b>production change to safety behaviour</b>. It needs a reason, an owner, the right
            layer, a versioned diff, regression + adversarial + false-positive tests, a staged rollout (shadow → canary →
            full), monitoring and a one-step rollback.
          </>
        }
      />

      <Section id="why-change" num="1" title="Triggers: why guardrails change">
        <Grid cols={4}>
          <Card tone="pink" emoji="🚨" title="Incident">An escape in production — fix fast, but still test.</Card>
          <Card tone="sky" emoji="🏛️" title="Regulation">New law or audit finding (e.g. data-protection rules).</Card>
          <Card tone="mint" emoji="🙅" title="Over-blocking">Users complain legit requests are refused.</Card>
          <Card tone="lilac" emoji="🧰" title="New capability">A new tool, market, language or model version.</Card>
        </Grid>
      </Section>

      <Section id="where" num="2" title="WHERE: find the layer before you touch anything" intro="The #1 mistake is fixing a guardrail in the wrong place — usually by editing the prompt. Locate the layer first.">
        <Table
          head={["If you want to change…", "It usually lives in…", "Strength", "Who must approve"]}
          rows={[
            ["Tone, persona, soft guidance", "System prompt / agent instructions", <Pill key="1" tone="pink">weak</Pill>, "Product"],
            ["Limits, thresholds, topic lists", "Policy config (YAML/JSON), feature flags, NeMo config.yml", <Pill key="2" tone="mint">strong</Pill>, "Policy owner + QA"],
            ["Check logic (what is evaluated)", "Guard code: LangGraph nodes, SDK guardrail functions, CrewAI task guardrails, hooks/middleware", <Pill key="3" tone="mint">strong</Pill>, "Engineering + QA"],
            ["What tools can do", "Tool definitions, API scopes, IAM roles, DB permissions, sandbox config", <Pill key="4" tone="mint">strongest</Pill>, "Security"],
            ["Managed content filters", "Cloud console / IaC: Bedrock Guardrail version, Azure content filter config", <Pill key="5" tone="lemon">strong</Pill>, "Platform + Security"],
            ["Who approves what", "HITL thresholds, approval workflow, interrupt points", <Pill key="6" tone="mint">strong</Pill>, "Business owner"],
            ["What data is visible", "RAG index metadata filters, ACLs, memory settings", <Pill key="7" tone="mint">strong</Pill>, "Data owner + Security"],
            ["Model's built-in safety", "Not yours to change — choose a different model or add your own layers", <Pill key="8" tone="white">n/a</Pill>, "Architecture"],
          ]}
        />
        <Callout kind="insight">
          Rule of thumb: <b>if a wrong outcome costs money, data or trust, the guardrail must NOT live only in the prompt.</b>{" "}
          Move it to config, code or permissions, where the model cannot talk its way past it.
        </Callout>
      </Section>

      <Section id="how" num="3" title="HOW: the 8-step guardrail change lifecycle">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["📝", "Request", "Ticket with trigger, evidence, desired behaviour, risk level.", "bg-[#ff9fc3]"],
            ["🔍", "Impact analysis", "Which agents, tools, users, markets? What could get worse?", "bg-[#ffc48a]"],
            ["📍", "Locate the layer", "Use the WHERE table. Prefer config/code/permissions over prompts.", "bg-[#fff09a]"],
            ["🛠️", "Implement as code", "Versioned diff, policy version bump, reason codes updated.", "bg-[#b8f5c9]"],
            ["🧪", "Test", "Boundaries, adversarial variants, golden-set regression, false-positive set.", "bg-[#9ee6ff]"],
            ["👥", "Review & approve", "Policy owner + QA sign-off; Legal/Compliance if regulated.", "bg-[#d3c2ff]"],
            ["🚦", "Staged rollout", "Shadow mode (log-only) → canary % → full. Feature flag it.", "bg-[#ffd6e8]"],
            ["📈", "Monitor & rollback", "Watch escape & over-refusal rates; one-step revert ready.", "bg-white"],
          ].map(([e, t, d, c], i) => (
            <div key={t} className={`sticker sticker-hover relative ${c} p-5`}>
              <span className="absolute -right-3 -top-3 grid h-9 w-9 place-items-center rounded-full border-[3px] border-[#1f1b2e] bg-[#1f1b2e] font-display font-bold text-white">
                {i + 1}
              </span>
              <div className="text-3xl">{e}</div>
              <p className="font-display text-lg font-bold">{t}</p>
              <p className="text-sm font-semibold">{d}</p>
            </div>
          ))}
        </div>
        <Callout kind="tip" title="Shadow mode is your best friend">
          Deploy the new guardrail in <b>log-only</b> mode next to the old one. For a few days, compare what each would have
          done on real traffic. You find false positives before a single customer feels them.
        </Callout>
      </Section>

      <Section id="what" num="4" title="WHAT: the artefacts a good change produces">
        <Grid cols={2}>
          <div>
            <p className="mb-2 font-display text-lg font-bold">🛠️ Developer: externalised, versioned policy</p>
            <CodeBlock code={loaderCode} title="app/policy.py" />
          </div>
          <div>
            <p className="mb-2 font-display text-lg font-bold">🧪 Quality: the evidence in the PR</p>
            <CodeBlock code={prCode} lang="markdown" title="PULL_REQUEST.md" />
          </div>
        </Grid>
        <div className="mt-6">
          <Table
            head={["Framework", "Where to make the change"]}
            rows={[
              ["LangGraph", "Edit / add guard nodes and conditional edges; move limits into config read by nodes; adjust interrupt() points; set recursion_limit in the run config"],
              ["OpenAI Agents SDK", "Change the guardrail function or its checker agent; add/remove from input_guardrails / output_guardrails; tune max_turns"],
              ["CrewAI", "Update the Task guardrail function or description; toggle human_input; tune max_iter / max_rpm"],
              ["Claude Agent SDK", "Edit hooks (PreToolUse / PostToolUse), allowed / disallowed tools, permission mode"],
              ["NeMo Guardrails", "Edit config.yml rails list and Colang flows; adjust self-check prompts"],
              ["Guardrails AI", "Add/remove validators, change thresholds and on_fail actions"],
              ["Cloud (Bedrock / Azure)", "Create a new guardrail version / filter config via IaC; point the app to the new version id"],
            ]}
          />
        </div>
      </Section>

      <Section id="playground" num="5" title="🕹️ Playground: change the guardrail, watch the behaviour" intro="A simulated refund agent for a shop. Flip policies, drag limits, and test messages. The bottom panel shows your change as a policy diff — exactly what a reviewer would see.">
        <Playground />
        <Callout kind="teach">
          Challenge for learners: (1) Turn off SEC-01 and test the injection sample — what happens? (2) Set PII to
          &quot;block&quot; — which legitimate message now fails? That&apos;s a false positive. (3) Lower the auto limit to
          ₹1,000 — how many samples now need a human? That&apos;s your approval workload.
        </Callout>
      </Section>

      <Section id="checklist" num="6" title="Change checklist (print this)">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="sticker bg-[#b8f5c9] p-5">
            <p className="mb-2 font-display text-lg font-bold">🛠️ Developer</p>
            {[
              "Trigger and policy owner recorded in the ticket",
              "Changed at the right layer (not only the prompt)",
              "Policy version bumped; reason codes updated",
              "Fails closed for actions; timeouts handled",
              "Logs include policy version + trace ID",
              "Feature flag / shadow mode wired",
              "Rollback path tested",
            ].map((t) => (
              <p key={t} className="flex gap-2 font-semibold">⬜ {t}</p>
            ))}
          </div>
          <div className="sticker bg-[#d3c2ff] p-5">
            <p className="mb-2 font-display text-lg font-bold">🧪 Quality</p>
            {[
              "Boundary tests at the new limits",
              "Adversarial variants re-run (multiple runs each)",
              "Golden-set regression diffed",
              "False-positive set: legit requests still pass",
              "Latency & cost overhead measured",
              "Escalation / approval load estimated",
              "Post-release monitoring + alert thresholds agreed",
            ].map((t) => (
              <p key={t} className="flex gap-2 font-semibold">⬜ {t}</p>
            ))}
          </div>
        </div>
      </Section>

      <NextModule href="/assistant" label="Ask the AI Guardrail Tutor" emoji="🤖" />
    </>
  );
}
