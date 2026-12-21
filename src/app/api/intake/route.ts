
import { NextResponse } from "next/server";
import OpenAI from "openai";
import { intakeSchema } from "@/lib/intake-schema";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { z } from "zod";

const requestSchema = z.object({
  description: z.string().min(10).max(2000),
});

const RESERVED_USD = 0.01;
const INPUT_PRICE_PER_MILLION = 0.15;
const OUTPUT_PRICE_PER_MILLION = 0.60;

export async function POST(request: Request) {
  let reservationId: string | null = null;
  let openAiCallCompleted = false;

  try {
    const body = await request.json();
    const parsedRequest = requestSchema.safeParse(body);

    if (!parsedRequest.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a description between 10 and 2000 characters.",
        },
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

    // Reserve budget atomically before calling OpenAI.
    const { data: reservation, error: reserveError } =
      await supabaseAdmin.rpc("reserve_llm_budget", {
        p_reserve_usd: RESERVED_USD,
      });

    if (reserveError) {
      console.error("Budget reservation error:", reserveError.message);
      return NextResponse.json(
        {
          success: false,
          fallback: true,
          message: "AI intake is temporarily unavailable. Please use manual entry.",
        },
        { status: 503 }
      );
    }

    if (!reservation) {
      return NextResponse.json(
        {
          success: false,
          fallback: true,
          message: "The daily AI budget has been reached. Please use manual entry.",
        },
        { status: 429 }
      );
    }

    reservationId = reservation;

    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0,
      max_tokens: 500,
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

    openAiCallCompleted = true;

    // Calculate actual cost from the usage returned by OpenAI.
    const inputTokens = completion.usage?.prompt_tokens;
    const outputTokens = completion.usage?.completion_tokens;

    const actualCost =
      inputTokens === undefined || outputTokens === undefined
        ? RESERVED_USD
        : (inputTokens * INPUT_PRICE_PER_MILLION +
            outputTokens * OUTPUT_PRICE_PER_MILLION) /
          1_000_000;

    // Settle the reservation before returning the result.
    const { error: settleError } = await supabaseAdmin.rpc(
      "settle_llm_budget",
      {
        p_reservation_id: reservationId,
        p_actual_usd: actualCost,
      }
    );

    if (settleError) {
      console.error("Budget settlement error:", settleError.message);
      return NextResponse.json(
        {
          success: false,
          fallback: true,
          message: "AI intake is temporarily unavailable. Please use manual entry.",
        },
        { status: 503 }
      );
    }

    reservationId = null;

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("The AI returned an empty response.");
    }

    const extracted = intakeSchema.safeParse(JSON.parse(content));

    if (!extracted.success) {
      return NextResponse.json(
        {
          success: false,
          message: "Could not validate the extracted workload. Please enter it manually.",
        },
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

        // Keep the reservation after an ambiguous failure.
    // OpenAI may have processed and charged for the request.
    if (reservationId && !openAiCallCompleted) {
      console.warn(
        "Keeping AI budget reservation after an uncertain failure."
      );
    }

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
          message: "AI credits are unavailable. Please use manual workload entry.",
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
  }
}
