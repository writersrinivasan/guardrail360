"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home", emoji: "🏠", color: "bg-[#ffd60a]", hover: "hover:bg-[#ffd60a]" },
  { href: "/understand", label: "1 · Understand", emoji: "🧠", color: "bg-[#ff9fc3]", hover: "hover:bg-[#ff9fc3]" },
  { href: "/who-decides", label: "2 · Who Decides", emoji: "⚖️", color: "bg-[#9ee6ff]", hover: "hover:bg-[#9ee6ff]" },
  { href: "/dev-quality", label: "3 · Dev + QA", emoji: "🛠️", color: "bg-[#b8f5c9]", hover: "hover:bg-[#b8f5c9]" },
  { href: "/change", label: "4 · Change It", emoji: "🔧", color: "bg-[#ffc48a]", hover: "hover:bg-[#ffc48a]" },
  { href: "/assistant", label: "AI Assistant", emoji: "🤖", color: "bg-[#d3c2ff]", hover: "hover:bg-[#d3c2ff]" },
];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <nav className="sticky top-0 z-50 border-b-4 border-[#1f1b2e] bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="sticker grid h-10 w-10 place-items-center bg-[#ffd60a] text-xl !shadow-[3px_3px_0_#1f1b2e]">
            🛡️
          </span>
          <span className="font-display text-xl font-bold">
            Guardrails <span className="rainbow-text">Studio</span>
          </span>
        </Link>
        <button
          className="sticker px-3 py-1 font-bold lg:hidden !shadow-[3px_3px_0_#1f1b2e]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
        <div className="hidden gap-2 lg:flex">
          {links.map((l) => (
            <NavLink key={l.href} {...l} active={path === l.href} />
          ))}
        </div>
      </div>
      {open && (
        <div className="flex flex-col gap-2 px-4 pb-4 lg:hidden" onClick={() => setOpen(false)}>
          {links.map((l) => (
            <NavLink key={l.href} {...l} active={path === l.href} />
          ))}
        </div>
      )}
    </nav>
  );
}

function NavLink({
  href,
  label,
  emoji,
  color,
  hover,
  active,
}: {
  href: string;
  label: string;
  emoji: string;
  color: string;
  hover: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full border-2 border-[#1f1b2e] px-3 py-1.5 text-sm font-extrabold transition ${
        active ? `${color} shadow-[3px_3px_0_#1f1b2e]` : `bg-white hover:-translate-y-0.5 ${hover}`
      }`}
    >
      <span className="mr-1">{emoji}</span>
      {label}
    </Link>
  );
}
