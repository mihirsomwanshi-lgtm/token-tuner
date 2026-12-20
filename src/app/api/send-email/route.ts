
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
const emailSchema = z.object({
  email: z.string().email(),
  shareLink: z.string().url().max(500),
});

export async function POST(request: Request) {
    const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  if (!rateLimit(ip, 3, 60_000)) {
    return NextResponse.json(
      { success: false, message: "Too many emails. Please try again in one minute." },
      { status: 429 }
    );
  }
  try {
   const contentLength = Number(request.headers.get("content-length") || 0);

if (contentLength > 10_000) {
  return NextResponse.json(
    { success: false, message: "Request is too large." },
    { status: 413 }
  );
}

const rawBody = await request.text();

if (new TextEncoder().encode(rawBody).length > 10_000) {
  return NextResponse.json(
    { success: false, message: "Request body is too large." },
    { status: 413 }
  );
}

const body = JSON.parse(rawBody);
    const parsed = emailSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Invalid email information." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { success: false, message: "Email service is not configured." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const appUrl = process.env.NEXT_PUBLIC_APP_URL;

if (!appUrl) {
  return NextResponse.json(
    { success: false, message: "App URL is not configured." },
    { status: 500 }
  );
}

const expectedOrigin = new URL(appUrl).origin;
const submittedUrl = new URL(parsed.data.shareLink);

if (
  submittedUrl.origin !== expectedOrigin ||
  !submittedUrl.pathname.startsWith("/report/")
) {
  return NextResponse.json(
    { success: false, message: "Invalid report link." },
    { status: 400 }
  );
}
    const { error } = await resend.emails.send({
      from: "TokenTuner <onboarding@resend.dev>",
      to: parsed.data.email,
      subject: "Your TokenTuner cost optimization report",
      html: `
        <h1>Your TokenTuner report is ready!</h1>
        <p>Open your saved cost optimization report here:</p>
        <p><a href="${parsed.data.shareLink}">View my report</a></p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { success: false, message: "Could not send email." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Report email sent successfully!",
    });
  } catch (error) {
    console.error("Email API error:", error);

    return NextResponse.json(
      { success: false, message: "Something went wrong." },
      { status: 500 }
    );
  }
}
