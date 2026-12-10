import type { ReactNode } from "react";
import Link from "next/link";

export const palette = {
  pink: "bg-[#ff9fc3]",
  sky: "bg-[#9ee6ff]",
  mint: "bg-[#b8f5c9]",
  peach: "bg-[#ffc48a]",
  lilac: "bg-[#d3c2ff]",
  lemon: "bg-[#fff09a]",
  white: "bg-white",
} as const;
export type Tone = keyof typeof palette;

export function PageHero({
  kicker,
  title,
  subtitle,
  emoji,
  tone = "pink",
}: {
  kicker: string;
  title: ReactNode;
  subtitle: ReactNode;
  emoji: string;
  tone?: Tone;
}) {
  return (
    <header className={`sticker ${palette[tone]} relative mb-10 overflow-hidden p-6 sm:p-10`}>
      <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full bg-white/40" />
      <div className="absolute -bottom-10 right-24 h-24 w-24 rounded-full bg-white/30" />
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="floaty sticker grid h-24 w-24 shrink-0 place-items-center bg-white text-5xl">{emoji}</div>
        <div>
          <p className="mb-2 inline-block rounded-full border-2 border-[#1f1b2e] bg-white px-3 py-0.5 text-xs font-extrabold uppercase tracking-widest">
            {kicker}
          </p>
          <h1 className="font-display text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-base font-semibold sm:text-lg">{subtitle}</p>
        </div>
      </div>
    </header>
  );
}

export function Section({
  id,
  num,
  title,
  intro,
  children,
}: {
  id?: string;
  num?: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mb-14 scroll-mt-24">
      <div className="mb-5 flex items-center gap-3">
        {num && (
          <span className="sticker grid h-11 w-11 shrink-0 place-items-center bg-[#1f1b2e] font-display text-lg font-bold text-white !shadow-[3px_3px_0_#ff4f8b]">
            {num}
          </span>
        )}
        <h2 className="font-display text-2xl font-bold sm:text-3xl">{title}</h2>
      </div>
      {intro && <p className="mb-6 max-w-4xl text-base font-semibold text-[#3d3656] sm:text-lg">{intro}</p>}
      {children}
    </section>
  );
}

export function Card({
  tone = "white",
  title,
  emoji,
  children,
  className = "",
}: {
  tone?: Tone;
  title?: ReactNode;
  emoji?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`sticker sticker-hover ${palette[tone]} p-5 ${className}`}>
      {(title || emoji) && (
        <h3 className="mb-2 flex items-center gap-2 font-display text-lg font-bold">
          {emoji && <span className="text-2xl">{emoji}</span>}
          {title}
        </h3>
      )}
      <div className="text-[15px] leading-relaxed">{children}</div>
    </div>
  );
}

export function Grid({ cols = 3, children }: { cols?: 2 | 3 | 4; children: ReactNode }) {
  const c = { 2: "md:grid-cols-2", 3: "md:grid-cols-2 lg:grid-cols-3", 4: "md:grid-cols-2 lg:grid-cols-4" }[cols];
  return <div className={`grid grid-cols-1 gap-5 ${c}`}>{children}</div>;
}

export function Callout({
  kind = "tip",
  title,
  children,
}: {
  kind?: "tip" | "warn" | "insight" | "teach";
  title?: string;
  children: ReactNode;
}) {
  const map = {
    tip: { bg: "bg-[#b8f5c9]", icon: "💡", label: "Practical tip" },
    warn: { bg: "bg-[#ffb3b3]", icon: "🚨", label: "Watch out" },
    insight: { bg: "bg-[#fff09a]", icon: "🔑", label: "Key insight" },
    teach: { bg: "bg-[#d3c2ff]", icon: "🎓", label: "Teaching note" },
  }[kind];
  return (
    <div className={`sticker ${map.bg} my-5 flex gap-4 p-5`}>
      <span className="text-3xl">{map.icon}</span>
      <div>
        <p className="font-display text-sm font-bold uppercase tracking-wider">{title ?? map.label}</p>
        <div className="mt-1 text-[15px] font-semibold leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

export function StoryVsTech({ story, tech }: { story: ReactNode; tech: ReactNode }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="sticker bg-[#fff09a] p-5">
        <p className="mb-2 font-display font-bold">📖 The everyday story</p>
        <div className="text-[15px] leading-relaxed">{story}</div>
      </div>
      <div className="sticker bg-[#1f1b2e] p-5 text-white !shadow-[5px_5px_0_#9b5de5]">
        <p className="mb-2 font-display font-bold text-[#9ee6ff]">⚙️ The technical truth</p>
        <div className="text-[15px] leading-relaxed">{tech}</div>
      </div>
    </div>
  );
}

export function Pill({ children, tone = "lemon" }: { children: ReactNode; tone?: Tone }) {
  return (
    <span className={`inline-block rounded-full border-2 border-[#1f1b2e] ${palette[tone]} px-2.5 py-0.5 text-xs font-extrabold`}>
      {children}
    </span>
  );
}

export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="sticker overflow-x-auto bg-white">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <thead>
          <tr className="rainbow-bar">
            {head.map((h) => (
              <th key={h} className="border-b-3 border-[#1f1b2e] px-4 py-3 font-display text-base font-bold text-[#1f1b2e]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={i % 2 ? "bg-[#fffaf3]" : "bg-white"}>
              {r.map((c, j) => (
                <td key={j} className={`border-t-2 border-[#1f1b2e]/15 px-4 py-3 align-top ${j === 0 ? "font-extrabold" : ""}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function NextModule({ href, label, emoji }: { href: string; label: string; emoji: string }) {
  return (
    <div className="mt-16 flex justify-end">
      <Link href={href} className="sticker sticker-hover inline-flex items-center gap-3 bg-[#ffd60a] px-6 py-4 font-display text-lg font-bold">
        Next: {emoji} {label} →
      </Link>
    </div>
  );
}

export function Toc({ items }: { items: { id: string; label: string }[] }) {
  return (
    <div className="no-print mb-10 flex flex-wrap gap-2">
      {items.map((it, i) => (
        <a
          key={it.id}
          href={`#${it.id}`}
          className="rounded-full border-2 border-[#1f1b2e] bg-white px-3 py-1 text-sm font-bold hover:bg-[#fff09a]"
        >
          {i + 1}. {it.label}
        </a>
      ))}
    </div>
  );
}
