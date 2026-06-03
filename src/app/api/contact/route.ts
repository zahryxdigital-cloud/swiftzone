import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Never statically pre-render this API route
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, company, email, phone, service, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // If no API key is configured, log and return success (dev/demo mode)
    if (!process.env.RESEND_API_KEY) {
      console.log("Contact form submission (no RESEND_API_KEY configured):", body);
      return NextResponse.json({ success: true });
    }

    // Instantiate inside handler so it never runs at build time
    const resend = new Resend(process.env.RESEND_API_KEY);
    const toEmail = process.env.CONTACT_TO_EMAIL ?? "info@swiftzone-fm.com";

    await resend.emails.send({
      from: "Swift Zone Website <onboarding@resend.dev>",
      to: toEmail,
      replyTo: email,
      subject: `New Enquiry from ${name} – ${service || "General"}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          <div style="background: #0B1F3A; padding: 24px; border-radius: 8px 8px 0 0;">
            <h2 style="color: #D4AF37; margin: 0; font-size: 20px;">New Website Enquiry</h2>
            <p style="color: rgba(255,255,255,0.6); margin: 4px 0 0; font-size: 13px;">Swift Zone Facilities Management</p>
          </div>
          <div style="border: 1px solid #E2E8F0; border-top: none; padding: 24px; border-radius: 0 0 8px 8px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; color: #64748B; font-size: 13px; width: 130px;">Full Name</td><td style="padding: 8px 0; color: #0F172A; font-weight: 600;">${name}</td></tr>
              <tr><td style="padding: 8px 0; color: #64748B; font-size: 13px;">Company</td><td style="padding: 8px 0; color: #0F172A;">${company || "—"}</td></tr>
              <tr><td style="padding: 8px 0; color: #64748B; font-size: 13px;">Email</td><td style="padding: 8px 0; color: #0F172A;"><a href="mailto:${email}" style="color: #0B1F3A;">${email}</a></td></tr>
              <tr><td style="padding: 8px 0; color: #64748B; font-size: 13px;">Phone</td><td style="padding: 8px 0; color: #0F172A;">${phone || "—"}</td></tr>
              <tr><td style="padding: 8px 0; color: #64748B; font-size: 13px;">Service</td><td style="padding: 8px 0; color: #0F172A;">${service || "—"}</td></tr>
            </table>
            <div style="margin-top: 16px; padding: 16px; background: #F8FAFC; border-radius: 6px; border-left: 3px solid #D4AF37;">
              <p style="color: #64748B; font-size: 12px; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.05em;">Message</p>
              <p style="color: #0F172A; margin: 0; line-height: 1.6;">${message}</p>
            </div>
          </div>
          <p style="color: #94A3B8; font-size: 11px; text-align: center; margin-top: 16px;">Sent from swiftzone-fm.com contact form</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
