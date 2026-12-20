import { z } from "zod";

export const intakeSchema = z.object({
  name: z.string().min(1).max(100),

  provider: z.enum([
    "OpenAI",
    "Anthropic",
    "Google Gemini",
    "Mistral",
    "DeepSeek",
    "Groq",
    "Together AI",
  ]),

  model: z.string().min(1).max(100),

  monthlyRequests: z.number().positive(),

  averageInputTokens: z.number().nonnegative(),

  averageOutputTokens: z.number().nonnegative(),

  task: z.enum([
    "Chat",
    "Classification / extraction",
    "Summarisation",
    "Code generation",
    "RAG / Q&A",
    "Agentic / multi-step",
  ]),

  quality: z.enum([
    "Must stay frontier",
    "Good enough",
    "Cheapest that works",
  ]),

  repeatedInputShare: z.number().min(0).max(100),

  batchEligibleShare: z.number().min(0).max(100),
});

export type IntakeData = z.infer<typeof intakeSchema>;
