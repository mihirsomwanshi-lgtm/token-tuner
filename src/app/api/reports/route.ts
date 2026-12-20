
import { NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "crypto";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { rateLimit } from "@/lib/rate-limit";

const reportSchema = z.object({
  workload: z
    .array(z.record(z.string(), z.unknown()))
    .min(1)
    .max(20),
  report: z
    .array(z.record(z.string(), z.unknown()))
    .min(1)
    .max(20),
  email: z.string().email().optional(),
  companyName: z.string().max(100).optional(),
});

export async function POST(request: Request) {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

if (!rateLimit(ip, 5, 60_000)) {
  return NextResponse.json(
    { success: false, message: "Too many requests. Please try again in one minute." },
    { status: 429 }
  );
}
   const contentLength = Number(request.headers.get("content-length") || 0);

if (
  !Number.isFinite(contentLength) ||
  contentLength < 0 ||
  contentLength > 100_000
) {
  return NextResponse.json(
    { success: false, message: "Invalid or oversized request." },
    { status: 413 }
  );
}
  try {
    const rawBody = await request.text();

if (new TextEncoder().encode(rawBody).length > 100_000) {
  return NextResponse.json(
    { success: false, message: "Request body is too large." },
    { status: 413 }
  );
}

const body = JSON.parse(rawBody);
    const parsed = reportSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid report information." },
        { status: 400 }
      );
    }

    const { workload, report, email, companyName } = parsed.data;

    const shareId = randomUUID();

    const { error } = await supabaseAdmin
      .from("reports")
      .insert({
        share_id: shareId,
        workload,
        report,
        owner_email: email ?? null,
        company_name: companyName ?? null,
        is_public: true,
      });

    if (error) {
      console.error("Save report error:", error.message);
      return NextResponse.json(
        { success: false, message: "Could not save report." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      shareId,
      message: "Report saved successfully!",
    });
  } catch (error) {
    console.error("Report API error:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong." },
      { status: 500 }
    );
  }
}
