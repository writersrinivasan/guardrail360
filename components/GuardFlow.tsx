// An SVG infographic of where guardrails sit inside an agent loop.
export default function GuardFlow() {
  const box = (x: number, y: number, w: number, h: number, fill: string, label: string, sub: string, emoji: string) => (
    <g>
      <rect x={x + 4} y={y + 4} width={w} height={h} rx={16} fill="#1f1b2e" />
      <rect x={x} y={y} width={w} height={h} rx={16} fill={fill} stroke="#1f1b2e" strokeWidth={3} />
      <text x={x + w / 2} y={y + 30} textAnchor="middle" fontSize={22}>
        {emoji}
      </text>
      <text x={x + w / 2} y={y + 55} textAnchor="middle" fontSize={14} fontWeight={800} fill="#1f1b2e">
        {label}
      </text>
      <text x={x + w / 2} y={y + 73} textAnchor="middle" fontSize={11} fontWeight={600} fill="#3d3656">
        {sub}
      </text>
    </g>
  );
  const arrow = (d: string, color = "#1f1b2e") => (
    <path d={d} fill="none" stroke={color} strokeWidth={3} className="flow-dash" markerEnd="url(#arr)" />
  );
  return (
    <div className="sticker overflow-x-auto bg-white p-4">
      <svg viewBox="0 0 980 360" className="min-w-[760px]" role="img" aria-label="Guardrails in an agent loop">
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#1f1b2e" />
          </marker>
        </defs>
        {box(10, 130, 120, 90, "#fff09a", "User / Event", "prompt, ticket, email", "🙋")}
        {box(170, 130, 130, 90, "#ff9fc3", "Input Guard", "injection · PII · topic", "🚧")}
        {box(345, 130, 150, 90, "#d3c2ff", "Agent Brain", "LLM + plan + memory", "🧠")}
        {box(545, 20, 150, 90, "#ffc48a", "Action Guard", "allow-list · limits · HITL", "🛑")}
        {box(760, 20, 150, 90, "#9ee6ff", "Tools / APIs", "DB, payments, email", "🧰")}
        {box(545, 240, 150, 90, "#b8f5c9", "Output Guard", "schema · facts · tone", "✅")}
        {box(760, 240, 150, 90, "#fff09a", "Response", "safe answer / action", "📬")}
        {arrow("M130,175 L165,175")}
        {arrow("M300,175 L340,175")}
        {arrow("M495,150 C520,90 520,70 540,65")}
        {arrow("M695,65 L755,65")}
        {arrow("M760,95 C640,160 560,170 500,170", "#9b5de5")}
        {arrow("M495,200 C520,260 520,280 540,285")}
        {arrow("M695,285 L755,285")}
        <text x={610} y={160} fontSize={11} fontWeight={800} fill="#9b5de5">
          tool results re-checked ↺
        </text>
        <g>
          <rect x={170} y={20} width={300} height={60} rx={14} fill="#1f1b2e" />
          <text x={320} y={45} textAnchor="middle" fontSize={13} fontWeight={800} fill="#ffd60a">
            🔭 Process guards wrap everything:
          </text>
          <text x={320} y={65} textAnchor="middle" fontSize={11} fontWeight={600} fill="white">
            max steps · budget · timeouts · audit log · kill-switch
          </text>
        </g>
        <g>
          <rect x={170} y={270} width={300} height={60} rx={14} fill="#ff4f8b" stroke="#1f1b2e" strokeWidth={3} />
          <text x={320} y={295} textAnchor="middle" fontSize={13} fontWeight={800} fill="white">
            🧑‍⚖️ Human-in-the-loop checkpoint
          </text>
          <text x={320} y={315} textAnchor="middle" fontSize={11} fontWeight={600} fill="white">
            for irreversible / high-value actions
          </text>
        </g>
      </svg>
    </div>
  );
}
