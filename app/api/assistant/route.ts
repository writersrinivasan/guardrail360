import { buildTutorGraph } from "@/lib/graph";
import type { GraphEvent, Mode } from "@/lib/infographic";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MODES: Mode[] = ["infographic", "story", "developer", "quality"];

export async function POST(req: Request) {
  // BYOK: the user's Groq key arrives per request in a header. It is never stored or logged server-side.
  const apiKey = req.headers.get("x-groq-key")?.trim() ?? "";
  if (!apiKey) {
    return Response.json({ error: "Missing Groq API key. Add yours in the key panel (BYOK)." }, { status: 401 });
  }
  let body: { question?: string; mode?: string; model?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  const question = String(body.question ?? "");
  const mode = (MODES.includes(body.mode as Mode) ? body.mode : "infographic") as Mode;
  const model = String(body.model || "llama-3.3-70b-versatile").slice(0, 100);

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const emit = (e: GraphEvent) => controller.enqueue(encoder.encode(JSON.stringify(e) + "\n"));
      try {
        const graph = buildTutorGraph();
        const final = await graph.invoke(
          { question, mode },
          { configurable: { apiKey, model, emit }, recursionLimit: 15 }
        );
        if (final.infographic) {
          emit({
            type: "result",
            infographic: final.infographic,
            blocked: Boolean(final.blocked),
            attempts: final.attempts,
            redactions: final.redactions,
          });
        } else {
          emit({ type: "error", message: "No answer produced." });
        }
      } catch (err) {
        let message = (err as Error)?.message ?? "Unknown error";
        if (message.includes(apiKey)) message = message.replaceAll(apiKey, "[key]");
        if (/401|invalid api key|authentication/i.test(message)) message = "Groq rejected the API key (401). Check your key.";
        else if (/model.*(not found|decommissioned|does not exist)/i.test(message))
          message = `Model "${model}" is unavailable on Groq. Pick another model.`;
        else if (/429|rate limit/i.test(message)) message = "Groq rate limit hit (429). Wait a moment and retry.";
        emit({ type: "error", message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
  });
}
