import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Guardrails Studio — Agents & Agentic AI",
  description:
    "A colourful teaching studio on guardrails in AI agents and agentic frameworks: what they are, who decides them, dev + QA practice, and how to change them.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=JetBrains+Mono:wght@400;600&family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <Nav />
        <main className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6">{children}</main>
        <footer className="no-print border-t-4 border-[#1f1b2e] bg-white/70 py-6 text-center text-sm font-semibold">
          <div className="rainbow-bar mx-auto mb-3 h-1.5 w-40 rounded-full" />
          Guardrails Studio · built with Next.js + LangGraph + Groq (BYOK) · a teaching companion
        </footer>
      </body>
    </html>
  );
}
