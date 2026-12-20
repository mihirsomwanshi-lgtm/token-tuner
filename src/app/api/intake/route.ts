import { NextResponse } from "next/server";
import OpenAI from "openai";
import { intakeSchema } from "@/lib/intake-schema";
import { z } from "zod";

const requestSchema = z.object({
  description: z.string().min(10).max(2000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsedRequest = requestSchema.safeParse(body);

    if (!parsedRequest.success) {
      return NextResponse.json(
        { success: false, message: "Please enter a description between 10 and 2000 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  return NextResponse.json(
    {
      success: false,
      fallback: true,
      message: "AI intake is unavailable. Please use manual workload entry.",
    },
    { status: 503 }
  );
}
    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: `Extract an LLM workload into JSON.
Return only these fields:
name, provider, model, monthlyRequests,
averageInputTokens, averageOutputTokens, task,
quality, repeatedInputShare, batchEligibleShare.

Use these exact allowed values:
provider: OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq, Together AI.
task: Chat, Classification / extraction, Summarisation, Code generation, RAG / Q&A, Agentic / multi-step.
quality: Must stay frontier, Good enough, Cheapest that works.

If a value is missing, make a reasonable estimate and do not invent precise facts.
Use 0 for unknown repeatedInputShare and batchEligibleShare.
Return valid JSON only.`,
        },
        {
          role: "user",
          content: parsedRequest.data.description,
        },
      ],
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("The AI returned an empty response.");
    }

    const extracted = intakeSchema.safeParse(JSON.parse(content));

    if (!extracted.success) {
      return NextResponse.json(
        { success: false, message: "Could not validate the extracted workload. Please enter it manually." },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      workload: extracted.data,
    });
  } catch (error) {
  console.error(
    "AI intake error:",
    error instanceof Error ? error.message : error
  );

  const message =
    error instanceof Error ? error.message : String(error);

  if (
    message.includes("no credits remaining") ||
    message.includes("insufficient_quota") ||
    message.includes("credit_balance_exhausted")
  ) {
    return NextResponse.json(
      {
        success: false,
        fallback: true,
        message:
          "AI credits are unavailable. Please use manual workload entry.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json(
    {
      success: false,
      fallback: true,
      message: "AI intake failed. Please use manual workload entry.",
    },
    { status: 503 }
  );
}}