
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const emailSchema = z.object({
  email: z.string().email(),
  shareLink: z.string().url(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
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
