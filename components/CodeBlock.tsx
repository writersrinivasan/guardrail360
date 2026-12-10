"use client";

import { useState } from "react";

export default function CodeBlock({
  code,
  lang = "python",
  title,
}: {
  code: string;
  lang?: string;
  title?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="sticker my-4 overflow-hidden bg-[#1f1b2e] !shadow-[5px_5px_0_#2ec4b6]">
      <div className="flex items-center justify-between border-b-2 border-white/10 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs font-bold text-white/80">{title ?? lang}</span>
        </div>
        <button
          onClick={() => {
            navigator.clipboard.writeText(code.trim());
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="rounded-full bg-white/10 px-3 py-0.5 text-xs font-bold text-white hover:bg-white/25"
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-[#e6f7ff]">
        <code>{code.trim()}</code>
      </pre>
    </div>
  );
}
