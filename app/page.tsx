import Link from "next/link";
import GuardFlow from "@/components/GuardFlow";
import { Callout, Card, Grid, Section, StoryVsTech } from "@/components/ui";

const modules = [
  {
    href: "/understand",
    n: "1",
    emoji: "🧠",
    title: "Understand Guardrails",
    text: "The 7 layers of guardrails, how every major agentic framework implements them, and a practical analysis of what works.",
    tone: "bg-[#ff9fc3]",
  },
  {
    href: "/who-decides",
    n: "2",
    emoji: "⚖️",
    title: "Who Decides?",
    text: "Model provider, framework, cloud, regulator, your company, your team — the honest answer to who owns each guardrail.",
    tone: "bg-[#9ee6ff]",
  },
  {
    href: "/dev-quality",
    n: "3",
    emoji: "🛠️",
    title: "Dev + Quality Lens",
    text: "Code you can copy, test strategies QA teams actually use, metrics, and real industrial incidents and patterns.",
    tone: "bg-[#b8f5c9]",
  },
  {
    href: "/change",
    n: "4",
    emoji: "🔧",
    title: "Change a Guardrail",
    text: "Where it lives, how to change it safely, what to test — plus a live playground to flip guardrails on and off.",
    tone: "bg-[#ffc48a]",
  },
];

export default function Home() {
  return (
    <>
      <header className="relative mb-14 grid items-center gap-10 pt-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="mb-4 inline-block rounded-full border-2 border-[#1f1b2e] bg-[#ffd60a] px-4 py-1 text-sm font-extrabold">
            🎨 A teaching studio for Agentic AI
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-6xl">
            Guardrails make agents <span className="rainbow-text">trustworthy</span>, not timid.
          </h1>
          <p className="mt-5 max-w-xl text-lg font-semibold text-[#3d3656]">
            An agent is an LLM that can <b>decide</b> and <b>act</b>. Guardrails are the rules, checks and limits that keep
            those decisions and actions inside the lines your users, your business and the law can live with.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/understand" className="sticker sticker-hover bg-[#ff4f8b] px-6 py-3 font-display text-lg font-bold text-white">
              Start learning →
            </Link>
            <Link href="/assistant" className="sticker sticker-hover bg-[#d3c2ff] px-6 py-3 font-display text-lg font-bold">
              🤖 Ask the AI tutor
            </Link>
          </div>
        </div>
        <div className="relative mx-auto h-80 w-80">
          {[
            ["#ff9fc3", 320, "Regulation"],
            ["#ffc48a", 262, "Company policy"],
            ["#fff09a", 204, "Framework guards"],
            ["#b8f5c9", 146, "Model alignment"],
          ].map(([c, s, label], i) => (
            <div
              key={label as string}
              className="absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-start justify-center rounded-full border-[3px] border-[#1f1b2e]"
              style={{ background: c as string, width: s as number, height: s as number, zIndex: i }}
            >
              <span className="mt-2 rounded-full bg-white px-2 text-[11px] font-extrabold">{label as string}</span>
            </div>
          ))}
          <div className="floaty absolute left-1/2 top-1/2 z-10 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[3px] border-[#1f1b2e] bg-white text-4xl">
            🤖
          </div>
        </div>
      </header>

      <Section num="★" title="The one picture to remember" intro="Every guardrail you will ever meet sits at one of these checkpoints. Draw this on the whiteboard first — everything else in this studio hangs off it.">
        <GuardFlow />
      </Section>

      <Section num="?" title="Guardrails in one breath">
        <StoryVsTech
          story={
            <>
              A new bank cashier is brilliant and fast. On day one you still give them a <b>cash limit</b>, a{" "}
              <b>list of things they may never say</b>, a <b>supervisor signature</b> for big withdrawals and a{" "}
              <b>CCTV camera</b>. You haven't made them less useful — you've made them <i>safe to hire</i>.
            </>
          }
          tech={
            <>
              Guardrails are <b>deterministic or model-based checks</b> placed on an agent's <b>inputs</b>,{" "}
              <b>reasoning steps</b>, <b>tool calls</b> and <b>outputs</b>, plus <b>process limits</b> (steps, cost,
              time) and <b>human approval gates</b>. They turn a probabilistic system into one with enforceable
              boundaries.
            </>
          }
        />
      </Section>

      <Section num="4" title="Four modules, one journey">
        <Grid cols={2}>
          {modules.map((m) => (
            <Link key={m.href} href={m.href} className={`sticker sticker-hover ${m.tone} block p-6`}>
              <div className="flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border-[3px] border-[#1f1b2e] bg-white text-2xl">
                  {m.emoji}
                </span>
                <span className="font-display text-sm font-bold uppercase tracking-widest">Module {m.n}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold">{m.title}</h3>
              <p className="mt-2 font-semibold">{m.text}</p>
            </Link>
          ))}
        </Grid>
      </Section>

      <Section num="🎓" title="Make it your own way of teaching">
        <Grid cols={3}>
          <Card tone="lemon" emoji="🎭" title="Story first">
            Every module opens with an everyday story next to the technical truth. Tell the story, then reveal the tech.
          </Card>
          <Card tone="lilac" emoji="🕹️" title="Play, then explain">
            Module 4 has a live playground. Let learners break a guardrail before you explain how to fix it.
          </Card>
          <Card tone="sky" emoji="🤖" title="AI tutor as a demo">
            The assistant <i>is</i> a guarded LangGraph agent. Students watch input guard → LLM → output guard run live.
          </Card>
        </Grid>
        <Callout kind="teach">
          Suggested 90-minute session: 15 min story + one-picture diagram → 20 min Module 1 → 15 min Module 2 debate
          (&quot;who should decide?&quot;) → 25 min Module 3 code + QA → 15 min Module 4 playground challenge.
        </Callout>
      </Section>
    </>
  );
}
