"use client";

import { useState } from "react";
import type { Infographic } from "@/lib/infographic";

const tones = ["#ff9fc3", "#9ee6ff", "#b8f5c9", "#ffc48a", "#d3c2ff", "#fff09a", "#ffb3b3"];

export default function InfographicView({ data, blocked }: { data: Infographic; blocked?: boolean }) {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <article className="pop-in space-y-6">
      {/* Title banner */}
      <div className={`sticker relative overflow-hidden p-6 sm:p-8 ${blocked ? "bg-[#ffb3b3]" : "bg-[#ffd60a]"}`}>
        <div className="rainbow-bar absolute inset-x-0 top-0 h-2" />
        <div className="flex items-center gap-4">
          <span className="floaty grid h-20 w-20 shrink-0 place-items-center rounded-3xl border-[3px] border-[#1f1b2e] bg-white text-5xl">
            {data.emoji}
          </span>
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight">{data.title}</h2>
            <p className="mt-1 text-lg font-semibold">{data.tagline}</p>
          </div>
        </div>
      </div>

      {/* Story vs Tech */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="sticker bg-[#fff09a] p-5">
          <p className="mb-1 font-display font-bold">📖 The story</p>
          <p className="leading-relaxed">{data.analogy.story}</p>
        </div>
        <div className="sticker bg-[#1f1b2e] p-5 text-white !shadow-[5px_5px_0_#9b5de5]">
          <p className="mb-1 font-display font-bold text-[#9ee6ff]">⚙️ The tech</p>
          <p className="leading-relaxed">{data.analogy.tech}</p>
        </div>
      </div>

      {/* Key points */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.keyPoints.map((k, i) => (
          <div key={i} className="sticker sticker-hover p-5" style={{ background: tones[i % tones.length] }}>
            <div className="text-3xl">{k.emoji}</div>
            <h3 className="mt-1 font-display text-lg font-bold">{k.title}</h3>
            <p className="text-[15px] leading-relaxed">{k.detail}</p>
          </div>
        ))}
      </div>

      {/* Flow */}
      <div className="sticker bg-white p-5">
        <p className="mb-4 font-display text-lg font-bold">🔁 How it flows</p>
        <ol className="flex flex-col gap-3 md:flex-row md:items-stretch">
          {data.flow.map((f, i) => (
            <li key={i} className="flex flex-1 items-center gap-2 md:flex-col md:items-stretch">
              <div className="flex-1 rounded-2xl border-[3px] border-[#1f1b2e] p-3" style={{ background: tones[(i + 2) % tones.length] }}>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#1f1b2e] text-sm font-bold text-white">{i + 1}</span>
                <p className="mt-2 font-extrabold">{f.step}</p>
                <p className="text-sm">{f.detail}</p>
              </div>
              {i < data.flow.length - 1 && <span className="text-center text-2xl font-bold md:hidden">↓</span>}
            </li>
          ))}
        </ol>
      </div>

      {/* Do / Don't */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="sticker bg-[#b8f5c9] p-5">
          <p className="mb-2 font-display text-lg font-bold">✅ Do</p>
          <ul className="space-y-2">
            {data.dos.map((d, i) => (
              <li key={i} className="flex gap-2"><span>🟢</span>{d}</li>
            ))}
          </ul>
        </div>
        <div className="sticker bg-[#ffb3b3] p-5">
          <p className="mb-2 font-display text-lg font-bold">⛔ Don&apos;t</p>
          <ul className="space-y-2">
            {data.donts.map((d, i) => (
              <li key={i} className="flex gap-2"><span>🔴</span>{d}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Industry + QA */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="sticker bg-[#9ee6ff] p-5">
          <p className="mb-2 font-display text-lg font-bold">🏭 Industry example · {data.industryExample.industry}</p>
          <p className="leading-relaxed">{data.industryExample.scenario}</p>
          <p className="mt-3 rounded-xl border-2 border-[#1f1b2e] bg-white p-3 text-sm font-bold">🛡️ {data.industryExample.guardrail}</p>
        </div>
        <div className="sticker bg-[#d3c2ff] p-5">
          <p className="mb-2 font-display text-lg font-bold">🧪 Quality checks</p>
          <ul className="space-y-2 text-sm">
            {data.qualityChecks.map((q, i) => (
              <li key={i} className="rounded-xl border-2 border-[#1f1b2e] bg-white p-2">
                <b>Test:</b> {q.test}
                <br />
                <b>Expect:</b> {q.expected}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Quiz */}
      <div className="sticker bg-[#ffc48a] p-5">
        <p className="mb-2 font-display text-lg font-bold">🎲 Quick quiz</p>
        <p className="mb-3 font-bold">{data.quiz.question}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {data.quiz.options.map((o, i) => {
            const shown = pick !== null;
            const right = i === data.quiz.answerIndex;
            return (
              <button
                key={i}
                onClick={() => setPick(i)}
                className={`rounded-xl border-[3px] border-[#1f1b2e] p-3 text-left font-semibold transition ${
                  shown && right ? "bg-[#b8f5c9]" : shown && pick === i ? "bg-[#ffb3b3]" : "bg-white hover:bg-[#fff09a]"
                }`}
              >
                {String.fromCharCode(65 + i)}. {o}
              </button>
            );
          })}
        </div>
        {pick !== null && (
          <p className="pop-in mt-3 font-bold">
            {pick === data.quiz.answerIndex ? "🎉 Correct! " : "🤔 Not quite. "}
            {data.quiz.why}
          </p>
        )}
      </div>

      <div className="sticker bg-[#1f1b2e] p-5 text-white !shadow-[5px_5px_0_#ff4f8b]">
        <p className="font-display font-bold text-[#ffd60a]">🎓 Teaching tip</p>
        <p className="mt-1">{data.teachTip}</p>
      </div>
    </article>
  );
}
