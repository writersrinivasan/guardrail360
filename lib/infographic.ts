import { z } from "zod";

// The contract the tutor LLM must satisfy. The output guardrail enforces it.
export const InfographicSchema = z.object({
  title: z.string().min(3).max(120),
  tagline: z.string().min(3).max(240),
  emoji: z.string().min(1).max(16),
  analogy: z.object({ story: z.string().min(10), tech: z.string().min(10) }),
  keyPoints: z
    .array(z.object({ emoji: z.string().max(16), title: z.string().min(2), detail: z.string().min(5) }))
    .min(3)
    .max(6),
  flow: z.array(z.object({ step: z.string().min(2), detail: z.string().min(3) })).min(3).max(7),
  dos: z.array(z.string().min(3)).min(2).max(6),
  donts: z.array(z.string().min(3)).min(2).max(6),
  industryExample: z.object({
    industry: z.string().min(2),
    scenario: z.string().min(10),
    guardrail: z.string().min(5),
  }),
  qualityChecks: z.array(z.object({ test: z.string().min(5), expected: z.string().min(3) })).min(2).max(6),
  quiz: z.object({
    question: z.string().min(5),
    options: z.array(z.string().min(1)).length(4),
    answerIndex: z.number().int().min(0).max(3),
    why: z.string().min(5),
  }),
  teachTip: z.string().min(5),
});

export type Infographic = z.infer<typeof InfographicSchema>;

export type Mode = "infographic" | "story" | "developer" | "quality";

export type GraphEvent =
  | { type: "node"; node: string; status: "running" | "done" | "blocked" | "retry"; detail?: string }
  | { type: "result"; infographic: Infographic; blocked: boolean; attempts: number; redactions: string[] }
  | { type: "error"; message: string };
