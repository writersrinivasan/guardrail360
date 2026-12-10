"use client";

import { useState, type ReactNode } from "react";

const colors = ["bg-[#ff9fc3]", "bg-[#9ee6ff]", "bg-[#b8f5c9]", "bg-[#ffc48a]", "bg-[#d3c2ff]", "bg-[#fff09a]"];

export default function Tabs({ tabs }: { tabs: { label: string; content: ReactNode }[] }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        {tabs.map((t, j) => (
          <button
            key={t.label}
            onClick={() => setI(j)}
            className={`rounded-full border-[3px] border-[#1f1b2e] px-4 py-1.5 text-sm font-extrabold transition ${
              i === j ? `${colors[j % colors.length]} shadow-[3px_3px_0_#1f1b2e]` : "bg-white hover:-translate-y-0.5"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={i} className="pop-in">
        {tabs[i].content}
      </div>
    </div>
  );
}
