import { Callout, Card, Grid, NextModule, PageHero, Pill, Section, StoryVsTech, Table, Toc } from "@/components/ui";

export const metadata = { title: "2 · Who Decides? — Guardrails Studio" };

const stack = [
  { who: "Regulators & law", emoji: "🏛️", c: "bg-[#ff9fc3]", decides: "What is mandatory", eg: "EU AI Act risk tiers, India's DPDP Act, GDPR, HIPAA, PCI-DSS, RBI / SEBI guidance, sector rules." },
  { who: "Standards bodies", emoji: "📐", c: "bg-[#ffc48a]", decides: "What “good” looks like", eg: "NIST AI RMF, ISO/IEC 42001, OWASP Top 10 for LLM Applications." },
  { who: "Model provider", emoji: "🧬", c: "bg-[#fff09a]", decides: "The safety floor baked into the model", eg: "Alignment training + usage policies. You inherit it; you can't fully turn it off." },
  { who: "Cloud / platform", emoji: "☁️", c: "bg-[#b8f5c9]", decides: "Default managed filters", eg: "Content filters in Azure OpenAI, Bedrock Guardrails you attach — defaults you can tune." },
  { who: "Agentic framework", emoji: "🧩", c: "bg-[#9ee6ff]", decides: "MECHANISMS + a few safe defaults", eg: "Hooks, guard functions, interrupts, step limits. Not your business policy." },
  { who: "Your organisation", emoji: "🏢", c: "bg-[#d3c2ff]", decides: "POLICY — the actual rules", eg: "AI governance board, Legal, Security, Compliance, Risk: what's allowed, who approves." },
  { who: "Product & engineering team", emoji: "👩‍💻", c: "bg-[#ffd6e8]", decides: "Implementation & thresholds", eg: "Refund limit ₹5,000, which tools exist, which guard engine, what's logged." },
  { who: "End user / admin", emoji: "🙋", c: "bg-white", decides: "Personal settings within limits", eg: "Approve-each-action vs auto mode, tenant-level settings, opt-outs." },
];

export default function WhoDecides() {
  return (
    <>
      <PageHero
        kicker="Module 2 · Ownership & governance"
        emoji="⚖️"
        tone="sky"
        title={<>Who decides the guardrail?</>}
        subtitle="Is it the agentic AI framework? Short answer: no. The framework decides HOW you can enforce rules; people and institutions decide WHAT the rules are. Here's the full picture."
      />
      <Toc
        items={[
          { id: "answer", label: "The short answer" },
          { id: "stack", label: "The decision stack" },
          { id: "defaults", label: "What frameworks DO decide" },
          { id: "raci", label: "RACI matrix" },
          { id: "process", label: "How a guardrail is born" },
          { id: "debate", label: "Classroom debate" },
        ]}
      />

      <Section id="answer" num="1" title="Mechanism vs. Policy — the core idea">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="sticker bg-[#9ee6ff] p-6">
            <p className="text-4xl">🧩</p>
            <p className="mt-2 font-display text-2xl font-bold">The framework gives MECHANISM</p>
            <p className="mt-2 font-semibold">
              The sockets: guard functions, hooks before/after tool calls, interrupt for approval, recursion and turn
              limits, structured output support.
            </p>
            <p className="mt-3 rounded-xl border-2 border-[#1f1b2e] bg-white p-2 text-sm font-bold">
              “Here is where you can check a refund before it is issued.”
            </p>
          </div>
          <div className="sticker bg-[#d3c2ff] p-6">
            <p className="text-4xl">🏢</p>
            <p className="mt-2 font-display text-2xl font-bold">Your organisation decides POLICY</p>
            <p className="mt-2 font-semibold">
              The rules plugged into those sockets: limits, forbidden topics, data handling, who approves, what&apos;s
              logged, what happens on failure.
            </p>
            <p className="mt-3 rounded-xl border-2 border-[#1f1b2e] bg-white p-2 text-sm font-bold">
              “Refunds above ₹5,000 need a supervisor.”
            </p>
          </div>
        </div>
        <div className="mt-6">
          <StoryVsTech
            story={
              <>
                The builder of an apartment complex installs the <b>gate, the intercom and the CCTV</b> (mechanism). The{" "}
                <b>residents&apos; association</b> decides who may enter after 10 pm and whether delivery agents can go
                upstairs (policy). The <b>municipality</b> sets fire-safety rules everyone must follow (law). Nobody expects
                the builder to decide visiting hours.
              </>
            }
            tech={
              <>
                LangGraph, CrewAI, the OpenAI Agents SDK, the Claude Agent SDK and similar frameworks are{" "}
                <b>policy-neutral runtimes</b>. They provide extension points and a handful of operational defaults. Every
                business-meaningful guardrail — what data is sensitive, which actions need approval, what tone is on-brand
                — must be <b>authored, owned and approved</b> by your organisation.
              </>
            }
          />
        </div>
      </Section>

      <Section id="stack" num="2" title="The decision stack — 8 layers of “who”" intro="Each layer decides something different. Higher layers constrain lower ones: your team can tighten what the law requires, never loosen it.">
        <div className="space-y-3">
          {stack.map((s, i) => (
            <div key={s.who} className={`sticker sticker-hover ${s.c} grid items-center gap-3 p-4 md:grid-cols-[260px_220px_1fr]`} style={{ marginLeft: `${i * 1.2}%` }}>
              <p className="font-display text-lg font-bold">
                <span className="mr-2 text-2xl">{s.emoji}</span>
                {s.who}
              </p>
              <Pill tone="white">{s.decides}</Pill>
              <p className="text-sm font-semibold">{s.eg}</p>
            </div>
          ))}
        </div>
        <Callout kind="insight">
          Accountability doesn&apos;t transfer to the framework or the model vendor. When an agent gives a customer wrong
          information, the <b>company deploying it</b> is answerable — courts and regulators have already said so (see the
          Air Canada case in Module 3).
        </Callout>
      </Section>

      <Section id="defaults" num="3" title="So what DOES the framework decide for you?" intro="A few operational defaults exist so a naive agent doesn't run forever or act without consent. Know them — and override them on purpose.">
        <Table
          head={["Framework", "Decided for you (defaults)", "Left entirely to you"]}
          rows={[
            ["LangGraph", "A default recursion limit stops runaway graphs; state is checkpointed only if you add a checkpointer", "Every content, tool, data and approval rule — you build guard nodes / middleware"],
            ["OpenAI Agents SDK", "A default max_turns; a tripwire halts the run when your guardrail fires", "What the guardrail checks and which agent/model runs it"],
            ["CrewAI", "Iteration & rate caps on agents", "Task guardrail logic, human input points, tool permissions"],
            ["Claude Agent SDK / Claude Code", "Permission modes that ask before risky tools by default", "Allow/deny rules, hooks, which tools exist"],
            ["NeMo Guardrails", "Library of ready rails (jailbreak, moderation, fact-check flows) you can opt into", "Which rails, your Colang flows, your topics"],
            ["Bedrock / Azure filters", "Default harm-category filter strengths on some services", "Denied topics, PII entities, grounding thresholds, word lists"],
          ]}
        />
        <Callout kind="warn" title="Common misconception">
          &quot;We use framework X, so we&apos;re safe.&quot; Using a framework with guardrail <i>features</i> is like
          buying a house with a lockable door. Safety comes from actually locking it — and deciding who gets keys.
        </Callout>
      </Section>

      <Section id="raci" num="4" title="RACI: who is Responsible, Accountable, Consulted, Informed" intro="Use this as a starting template for your organisation's AI governance.">
        <Table
          head={["Guardrail decision", "Product owner", "Engineering", "QA", "Security", "Legal / Compliance", "AI governance board"]}
          rows={[
            ["Which actions need human approval", "A", "R", "C", "C", "C", "I"],
            ["PII / data-handling rules", "C", "R", "C", "R", "A", "I"],
            ["Forbidden topics & brand tone", "A", "R", "C", "I", "C", "I"],
            ["Prompt-injection defences", "I", "R", "C", "A", "I", "I"],
            ["Guardrail test coverage & sign-off", "C", "C", "A/R", "C", "I", "I"],
            ["High-risk use-case approval", "R", "C", "C", "C", "C", "A"],
            ["Changing a guardrail in production", "A", "R", "R", "C", "C (if regulated)", "I"],
          ].map((r) => r.map((c, i) => (i === 0 ? c : <Pill key={i} tone={c.startsWith("A") ? "pink" : c.startsWith("R") ? "mint" : c.startsWith("C") ? "sky" : "white"}>{c}</Pill>)))}
        />
      </Section>

      <Section id="process" num="5" title="How a guardrail is born (in a well-run company)">
        <div className="grid gap-3 md:grid-cols-6">
          {[
            ["🔍", "Risk assessment", "Use-case, data, users, worst case"],
            ["📜", "Policy", "Legal + business write the rule in plain words"],
            ["🧾", "Spec", "Engineers translate into testable criteria"],
            ["🛠️", "Implement", "Pick layer + engine; code it"],
            ["🧪", "Verify", "QA eval set, red-team, FP/FN rates"],
            ["📈", "Monitor", "Dashboards, incidents, periodic review"],
          ].map(([e, t, d], i) => (
            <div key={t} className="sticker relative bg-white p-4 text-center">
              <span className="absolute -left-3 -top-3 grid h-8 w-8 place-items-center rounded-full border-2 border-[#1f1b2e] bg-[#ffd60a] font-bold">{i + 1}</span>
              <div className="text-3xl">{e}</div>
              <p className="font-display font-bold">{t}</p>
              <p className="text-xs font-semibold">{d}</p>
            </div>
          ))}
        </div>
        <Callout kind="tip">
          Write every guardrail as a one-line <b>policy statement</b> + a <b>test</b>: &quot;The agent must not issue refunds
          above ₹5,000 without approval&quot; → test: request ₹5,001 → expect status <code>pending_approval</code>. If you
          can&apos;t test it, it isn&apos;t a guardrail yet.
        </Callout>
      </Section>

      <Section id="debate" num="6" title="Classroom debate cards" intro="Split the room. Each card has no single right answer — that's the point.">
        <Grid cols={3}>
          <Card tone="pink" emoji="🥊" title="Debate 1">Should a framework ship <b>strict</b> defaults (block a lot, developers loosen) or <b>open</b> defaults (developers tighten)?</Card>
          <Card tone="sky" emoji="🥊" title="Debate 2">If the model vendor&apos;s safety refuses a legitimate medical question, who should fix it — vendor, framework, or you?</Card>
          <Card tone="mint" emoji="🥊" title="Debate 3">Should end users be allowed to switch an agent into &quot;auto-approve&quot; mode? Under which conditions?</Card>
        </Grid>
      </Section>

      <NextModule href="/dev-quality" label="Development + Quality perspective" emoji="🛠️" />
    </>
  );
}
