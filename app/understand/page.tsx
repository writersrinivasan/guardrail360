import { Callout, Card, Grid, NextModule, PageHero, Pill, Section, StoryVsTech, Table, Toc } from "@/components/ui";

export const metadata = { title: "1 · Understand Guardrails — Guardrails Studio" };

const layers = [
  {
    emoji: "🚧", name: "Input guardrails", tone: "pink" as const,
    what: "Check what comes IN before the model sees it.",
    examples: "Prompt-injection detection, jailbreak filters, PII redaction, topic/scope limits, language & length limits.",
    how: "Regex & allow-lists → classifiers (Llama Prompt Guard, Presidio) → LLM-as-judge.",
  },
  {
    emoji: "✅", name: "Output guardrails", tone: "mint" as const,
    what: "Check what goes OUT before a human or system receives it.",
    examples: "JSON/schema validation, toxicity, PII leakage, hallucination/grounding checks, brand tone, disclaimers.",
    how: "Pydantic/Zod schemas, Guardrails AI validators, grounding checks, re-ask loops.",
  },
  {
    emoji: "🛑", name: "Action / tool guardrails", tone: "peach" as const,
    what: "Control what the agent can DO in the world.",
    examples: "Tool allow-lists, argument validation (refund ≤ ₹5,000), read-only DB users, sandboxed code, rate limits.",
    how: "Pre-tool hooks, least-privilege credentials, policy engines (OPA), API gateways.",
  },
  {
    emoji: "🔭", name: "Process guardrails", tone: "sky" as const,
    what: "Bound the agent's loop itself.",
    examples: "Max steps/turns, token & money budgets, timeouts, loop detection, kill-switch.",
    how: "LangGraph recursion_limit, OpenAI Agents SDK max_turns, CrewAI max_iter / max_rpm.",
  },
  {
    emoji: "🗄️", name: "Data / retrieval guardrails", tone: "lilac" as const,
    what: "Control what knowledge the agent may read and remember.",
    examples: "Document-level ACLs in RAG, tenant isolation, memory TTL, no training on customer data.",
    how: "Metadata filters on vector search, row-level security, scrubbing before memory write.",
  },
  {
    emoji: "🧑‍⚖️", name: "Human-in-the-loop", tone: "lemon" as const,
    what: "Put a person at irreversible or high-value moments.",
    examples: "Approve payments above a limit, approve emails to customers, review code before merge.",
    how: "LangGraph interrupt(), CrewAI human_input, Claude Agent SDK permission prompts, approval queues.",
  },
  {
    emoji: "📜", name: "Governance & observability", tone: "white" as const,
    what: "Prove what happened and improve over time.",
    examples: "Audit logs of every prompt/tool call, trace IDs, guardrail hit dashboards, incident playbooks.",
    how: "LangSmith / Langfuse / OpenTelemetry traces, SIEM export, model & policy version tags.",
  },
];

export default function Understand() {
  return (
    <>
      <PageHero
        kicker="Module 1 · Foundations + practical analysis"
        emoji="🧠"
        tone="pink"
        title={<>Understanding Guardrails in Agents</>}
        subtitle="Why agents need more than a polite system prompt, the seven layers of guardrails, how today's agentic frameworks implement them, and an honest analysis of trade-offs."
      />
      <Toc
        items={[
          { id: "why", label: "Why agents are different" },
          { id: "layers", label: "The 7 layers" },
          { id: "techniques", label: "How guards decide" },
          { id: "frameworks", label: "Framework by framework" },
          { id: "analysis", label: "Practical analysis" },
          { id: "maturity", label: "Maturity ladder" },
        ]}
      />

      <Section id="why" num="1" title="Chatbots talk. Agents act." intro="A chatbot's worst day is an embarrassing sentence. An agent's worst day is a wrong refund, a deleted database, or an email to 10,000 customers. The risk grows with three dials.">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ["🎚️", "Autonomy", "How many steps can it take without a human?", "bg-[#ff9fc3]"],
            ["🔌", "Access", "Which tools, data and credentials can it touch?", "bg-[#9ee6ff]"],
            ["↩️", "Reversibility", "Can a mistake be undone cheaply?", "bg-[#b8f5c9]"],
          ].map(([e, t, d, c]) => (
            <div key={t} className={`sticker ${c} p-6 text-center`}>
              <div className="text-5xl">{e}</div>
              <p className="mt-2 font-display text-2xl font-bold">{t}</p>
              <p className="font-semibold">{d}</p>
            </div>
          ))}
        </div>
        <div className="sticker mt-6 bg-[#1f1b2e] p-6 text-center text-white !shadow-[5px_5px_0_#ffd60a]">
          <p className="font-display text-xl font-bold sm:text-2xl">
            Risk ≈ <span className="text-[#ff9fc3]">Autonomy</span> × <span className="text-[#9ee6ff]">Access</span> ×{" "}
            <span className="text-[#b8f5c9]">Irreversibility</span>
          </p>
          <p className="mt-2 font-semibold text-white/80">
            Guardrails are how you turn each dial down only where it matters — so the agent stays useful everywhere else.
          </p>
        </div>
        <div className="mt-6">
          <StoryVsTech
            story={
              <>
                Think of an <b>auto-rickshaw driver</b> who knows the city brilliantly. The traffic signals (input
                rules), the meter (budget), the lane lines (allowed actions), and the traffic police (human review) don&apos;t
                slow a good driver — they make it safe for <i>everyone</i> to share the road.
              </>
            }
            tech={
              <>
                An LLM is <b>probabilistic</b>: the same input can produce different outputs, and it can be steered by
                text it reads (including tool results and documents). Guardrails add <b>deterministic boundaries</b>{" "}
                around a non-deterministic core. The system prompt alone is a <i>request</i>; a guardrail is{" "}
                <i>enforcement</i>.
              </>
            }
          />
        </div>
      </Section>

      <Section id="layers" num="2" title="The 7 layers of agent guardrails" intro="Use this as your mental checklist. Mature systems have something at every layer — and the most critical layers (actions, HITL) never rely on the model's goodwill.">
        <Grid cols={3}>
          {layers.map((l) => (
            <Card key={l.name} tone={l.tone} emoji={l.emoji} title={l.name}>
              <p className="font-bold">{l.what}</p>
              <p className="mt-2"><b>Examples:</b> {l.examples}</p>
              <p className="mt-2 rounded-xl border-2 border-[#1f1b2e] bg-white/70 p-2 text-sm"><b>Built with:</b> {l.how}</p>
            </Card>
          ))}
        </Grid>
        <Callout kind="insight">
          The model provider&apos;s built-in safety (refusing to help build weapons, etc.) is <b>not</b> one of your
          layers — it&apos;s a floor you inherit. It knows nothing about <i>your</i> refund policy, <i>your</i> customers&apos;
          data, or <i>your</i> regulators.
        </Callout>
      </Section>

      <Section id="techniques" num="3" title="How a guardrail actually decides" intro="Every guardrail is one of four engines. Good designs stack them: cheapest and most deterministic first, smartest and slowest last.">
        <Table
          head={["Engine", "How it works", "Speed / cost", "Strength", "Weakness"]}
          rows={[
            ["📏 Deterministic rules", "Regex, allow/deny lists, schemas, numeric limits", <Pill key="a" tone="mint">~1 ms · free</Pill>, "Predictable, testable, auditable", "Brittle to paraphrase; can't judge meaning"],
            ["🤖 ML classifiers", "Small trained models: toxicity, PII NER, prompt-injection detectors", <Pill key="b" tone="lemon">10–100 ms · cheap</Pill>, "Generalises beyond keywords", "Needs eval data; has false positives"],
            ["🧑‍⚖️ LLM-as-judge", "A second LLM checks policy, grounding or tone", <Pill key="c" tone="peach">0.3–2 s · tokens</Pill>, "Understands nuance and context", "Itself non-deterministic; can be injected"],
            ["🏗️ Structural", "Graph topology, state machines, permissions, sandboxes", <Pill key="d" tone="mint">0 ms · design time</Pill>, "Impossible paths stay impossible", "Needs upfront design; less flexible"],
            ["🙋 Human", "Approval or review step", <Pill key="e" tone="pink">minutes–hours</Pill>, "Accountability, judgment", "Slow, costly, approval fatigue"],
          ]}
        />
        <Callout kind="tip">
          Order matters: <b>rules → classifier → LLM judge → human</b>. Block the obvious cheaply, spend tokens only on
          the ambiguous, and spend human attention only on the truly risky.
        </Callout>
      </Section>

      <Section id="frameworks" num="4" title="How agentic frameworks implement guardrails" intro="Frameworks don't ship your policy — they ship the hooks where you plug policy in. Here is where each one gives you a grip.">
        <Table
          head={["Framework", "Native guardrail mechanisms", "Process limits", "Human-in-the-loop"]}
          rows={[
            ["LangGraph / LangChain", "Guard nodes + conditional edges; LangChain agent middleware (e.g. PII, human-in-the-loop) around model & tool calls", "recursion_limit on graph runs", "interrupt() + checkpointer to pause/resume"],
            ["OpenAI Agents SDK", "@input_guardrail / @output_guardrail functions that raise a tripwire; tool guardrails", "max_turns on Runner", "Approve tool calls via your own logic"],
            ["CrewAI", "Task guardrail functions/LLM checks returning pass/fail with feedback; expected output models", "max_iter, max_rpm, max_execution_time", "human_input=True on tasks"],
            ["AutoGen / MS Agent Framework", "Middleware & termination conditions; Docker code executors", "MaxMessageTermination, timeouts", "UserProxy / human input modes"],
            ["Claude Agent SDK", "Hooks (PreToolUse, PostToolUse), allowed/disallowed tools, canUseTool callback", "max turns", "Permission modes that ask before acting"],
            ["Google ADK", "before/after model & tool callbacks, plugins", "Run config limits", "Callback-driven confirmation"],
            ["NVIDIA NeMo Guardrails", "Colang rails: input, output, dialog, retrieval, execution", "Flow-level control", "Via dialog flows"],
            ["Guardrails AI", "Guard + Hub validators with on_fail: exception / fix / reask / filter", "—", "—"],
            ["Cloud: Bedrock Guardrails, Azure AI Content Safety", "Managed content filters, denied topics, PII, grounding checks — versioned resources", "—", "—"],
          ]}
        />
        <Callout kind="warn">
          APIs move fast. Treat this table as a <b>map of concepts</b>, and verify exact parameter names against the version
          your team has pinned before you teach or ship.
        </Callout>
      </Section>

      <Section id="analysis" num="5" title="Practical analysis: what really works" intro="Lessons that show up again and again in production teams.">
        <Grid cols={2}>
          <Card tone="mint" emoji="🏆" title="What works">
            <ul className="list-disc space-y-1 pl-5">
              <li><b>Least privilege beats clever prompts.</b> An agent with a read-only DB user cannot drop a table, whatever it is told.</li>
              <li><b>Validate tool arguments, not just text.</b> The dangerous part of an agent is the function call.</li>
              <li><b>Defence in depth.</b> Assume each layer misses ~some % — layers multiply protection.</li>
              <li><b>Structured outputs + re-ask</b> fix most formatting failures automatically.</li>
              <li><b>Guardrails as code</b>, versioned, reviewed and tested like any feature.</li>
            </ul>
          </Card>
          <Card tone="pink" emoji="💥" title="What fails">
            <ul className="list-disc space-y-1 pl-5">
              <li><b>Prompt-only guardrails</b> (&quot;never do X&quot; in the system prompt) — bypassed by injection.</li>
              <li><b>Trusting tool output.</b> A web page or PDF can carry indirect prompt injection.</li>
              <li><b>Over-blocking.</b> 20% false positives and users route around your product.</li>
              <li><b>No budget limits</b> — infinite loops become infinite bills.</li>
              <li><b>Approval fatigue</b> — if humans approve everything, they stop reading.</li>
            </ul>
          </Card>
        </Grid>
        <div className="mt-6">
          <Table
            head={["Trade-off", "Too loose", "Too tight", "Sweet spot"]}
            rows={[
              ["Safety vs helpfulness", "Harmful / wrong actions", "Refuses valid requests", "Tune on real traffic; track both FP and FN"],
              ["Latency", "Fast but unchecked", "Every call +2 s of judges", "Parallel guards; LLM judge only on risky paths"],
              ["Cost", "Cheap until an incident", "Doubles token spend", "Small models for guards, big model for work"],
              ["Autonomy", "Agent does anything", "Human approves everything", "Risk-tiered HITL by amount / reversibility"],
            ]}
          />
        </div>
      </Section>

      <Section id="maturity" num="6" title="Guardrail maturity ladder" intro="Use this to assess any team or project in under five minutes.">
        <div className="space-y-3">
          {[
            ["L0", "Hope", "System prompt says “be safe”. Nothing enforced.", "bg-[#ffb3b3]", "w-[40%]"],
            ["L1", "Filters", "Input/output content filters, basic PII masking.", "bg-[#ffc48a]", "w-[55%]"],
            ["L2", "Controlled actions", "Tool allow-lists, argument limits, least-privilege creds, step & budget caps.", "bg-[#fff09a]", "w-[70%]"],
            ["L3", "Tested & observed", "Guardrail eval suites in CI, red-teaming, traces and dashboards.", "bg-[#b8f5c9]", "w-[85%]"],
            ["L4", "Governed", "Policy owners, versioned guardrails, change control, audits, incident drills.", "bg-[#9ee6ff]", "w-full"],
          ].map(([lvl, name, d, c, w]) => (
            <div key={lvl} className={`sticker ${c} ${w} p-4`}>
              <span className="mr-2 rounded-full bg-[#1f1b2e] px-2 py-0.5 font-display text-sm font-bold text-white">{lvl}</span>
              <b className="font-display text-lg">{name}</b> — <span className="font-semibold">{d}</span>
            </div>
          ))}
        </div>
        <Callout kind="teach">
          Classroom exercise: give each group a product (food-delivery support bot, coding agent, HR screening agent) and
          ask them to place it on the ladder and list the next two guardrails to reach the next level.
        </Callout>
      </Section>

      <NextModule href="/who-decides" label="Who decides the guardrail?" emoji="⚖️" />
    </>
  );
}
