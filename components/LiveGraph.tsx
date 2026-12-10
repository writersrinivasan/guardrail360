"use client";

export type NodeStatus = "idle" | "running" | "done" | "blocked" | "retry";

const NODES: { id: string; label: string; emoji: string; x: number; y: number; kind: string }[] = [
  { id: "input_guard", label: "Input Guard", emoji: "🚧", x: 20, y: 70, kind: "rules · regex" },
  { id: "scope_guard", label: "Scope Guard", emoji: "🎯", x: 200, y: 70, kind: "LLM classifier" },
  { id: "tutor", label: "Tutor LLM", emoji: "🧠", x: 380, y: 70, kind: "Groq model" },
  { id: "output_guard", label: "Output Guard", emoji: "✅", x: 560, y: 70, kind: "schema · PII" },
  { id: "refusal", label: "Safe Fallback", emoji: "🛡️", x: 290, y: 200, kind: "refusal node" },
];

const fill: Record<NodeStatus, string> = {
  idle: "#ffffff",
  running: "#fff09a",
  done: "#b8f5c9",
  blocked: "#ffb3b3",
  retry: "#ffc48a",
};

export default function LiveGraph({
  status,
  details,
}: {
  status: Record<string, NodeStatus>;
  details: Record<string, string>;
}) {
  const st = (id: string) => status[id] ?? "idle";
  return (
    <div className="sticker overflow-x-auto bg-white p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="font-display font-bold">🕸️ Live LangGraph trace</p>
        <div className="flex flex-wrap gap-2 text-[11px] font-extrabold">
          {(["running", "done", "retry", "blocked"] as NodeStatus[]).map((s) => (
            <span key={s} className="rounded-full border-2 border-[#1f1b2e] px-2" style={{ background: fill[s] }}>
              {s}
            </span>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 740 290" className="min-w-[640px]">
        <defs>
          <marker id="a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#1f1b2e" />
          </marker>
        </defs>
        <text x={0} y={20} fontSize={12} fontWeight={800}>START</text>
        <path d="M20,28 L60,65" stroke="#1f1b2e" strokeWidth={2.5} markerEnd="url(#a2)" fill="none" />
        {[
          ["M160,105 L195,105", "input_guard"],
          ["M340,105 L375,105", "scope_guard"],
          ["M520,105 L555,105", "tutor"],
        ].map(([d, from]) => (
          <path key={d} d={d} stroke="#1f1b2e" strokeWidth={2.5} markerEnd="url(#a2)" fill="none" className={st(from) === "done" ? "flow-dash" : ""} />
        ))}
        {/* re-ask loop */}
        <path d="M630,68 C630,20 450,20 450,64" stroke="#ff9f1c" strokeWidth={2.5} fill="none" markerEnd="url(#a2)" className={st("output_guard") === "retry" ? "flow-dash" : ""} />
        <text x={500} y={28} fontSize={11} fontWeight={800} fill="#ff9f1c">re-ask if invalid ↺</text>
        {/* END */}
        <path d="M700,105 L730,105" stroke="#1f1b2e" strokeWidth={2.5} markerEnd="url(#a2)" fill="none" />
        <text x={690} y={150} fontSize={12} fontWeight={800}>END</text>
        {/* block edges */}
        {["M90,142 C90,230 200,235 285,235", "M270,142 C270,180 300,190 320,196", "M630,142 C630,230 520,235 435,235"].map((d) => (
          <path key={d} d={d} stroke="#ff4f8b" strokeWidth={2} strokeDasharray="5 4" fill="none" markerEnd="url(#a2)" />
        ))}
        {NODES.map((n) => {
          const s = st(n.id);
          return (
            <g key={n.id}>
              <rect x={n.x + 4} y={n.y + 4} width={140} height={72} rx={14} fill="#1f1b2e" />
              <rect x={n.x} y={n.y} width={140} height={72} rx={14} fill={fill[s]} stroke="#1f1b2e" strokeWidth={3}>
                {s === "running" && <animate attributeName="stroke-width" values="3;6;3" dur="0.8s" repeatCount="indefinite" />}
              </rect>
              <text x={n.x + 70} y={n.y + 26} textAnchor="middle" fontSize={20}>{n.emoji}</text>
              <text x={n.x + 70} y={n.y + 47} textAnchor="middle" fontSize={13} fontWeight={800}>{n.label}</text>
              <text x={n.x + 70} y={n.y + 63} textAnchor="middle" fontSize={10} fontWeight={600} fill="#3d3656">{n.kind}</text>
            </g>
          );
        })}
      </svg>
      <ul className="mt-2 space-y-1 text-sm">
        {NODES.filter((n) => details[n.id]).map((n) => (
          <li key={n.id} className="pop-in">
            <b>{n.emoji} {n.label}:</b> {details[n.id]}
          </li>
        ))}
      </ul>
    </div>
  );
}
