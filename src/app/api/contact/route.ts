export const runtime = 'edge';

import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, businessType, studentRange, source, message } =
    body;

  if (!name || !email || !businessType || !message) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  const { error } = await resend.emails.send({
    from: "Zonnetix Contact Form <support@zonnetix.com>",
    to: "support@zonnetix.com",
    replyTo: email,
    subject: `New enquiry from ${name} — ${businessType}`,
    html: `
      <table style="font-family:sans-serif;font-size:14px;color:#1e293b;width:100%;max-width:560px;border-collapse:collapse;">
        <tr><td style="padding:24px 0 8px;font-size:20px;font-weight:700;">New Contact Form Submission</td></tr>
        <tr><td style="padding:4px 0;"><strong>Name:</strong> ${name}</td></tr>
        <tr><td style="padding:4px 0;"><strong>Email:</strong> <a href="mailto:${email}">${email}</a></td></tr>
        ${phone ? `<tr><td style="padding:4px 0;"><strong>Phone:</strong> ${phone}</td></tr>` : ""}
        <tr><td style="padding:4px 0;"><strong>Business type:</strong> ${businessType}</td></tr>
        ${studentRange ? `<tr><td style="padding:4px 0;"><strong>Students:</strong> ${studentRange}</td></tr>` : ""}
        ${source ? `<tr><td style="padding:4px 0;"><strong>Heard about us via:</strong> ${source}</td></tr>` : ""}
        <tr><td style="padding:12px 0 4px;border-top:1px solid #e2e8f0;margin-top:12px;">
          <strong>Message:</strong><br/>
          <p style="margin:8px 0 0;white-space:pre-wrap;">${message}</p>
        </td></tr>
      </table>
    `,
  });

  if (error) {
    console.error("[contact] resend error:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
