import { NextResponse } from "next/server";

interface InquiryPayload {
  name?: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  details?: string;
}

/**
 * POST /api/contact
 * Validates project inquiries and forwards them to a configured integration
 * (`CONTACT_WEBHOOK_URL` or `RESEND_API_KEY`) when environment variables are set.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const company = (body.company ?? "").trim();
    const service = (body.service ?? "General Inquiry").trim();
    const budget = (body.budget ?? "Unspecified").trim();
    const details = (body.details ?? "").trim();

    const errors: Record<string, string> = {};
    if (name.length < 2) {
      errors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (details.length < 15) {
      errors.details =
        "Please provide at least 15 characters describing your project.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted fields and try again.",
          errors,
        },
        { status: 400 }
      );
    }

    const inquiryRecord = {
      id: `inq_${Date.now()}`,
      name,
      email,
      company: company || "Not provided",
      service,
      budget,
      details,
      receivedAt: new Date().toISOString(),
    };

    // Optional Webhook integration (e.g., n8n, Slack, Formspree, Make, custom CRM)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiryRecord),
      });
      if (!webhookRes.ok) {
        throw new Error(`Webhook delivery failed with ${webhookRes.status}`);
      }
    }

    // Optional Resend email delivery integration
    const resendApiKey = process.env.RESEND_API_KEY;
    const notifyTo = process.env.CONTACT_TO_EMAIL || "dualsparkstudio@gmail.com";
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL ||
            "DualSpark Studio <onboarding@resend.dev>",
          to: [notifyTo],
          reply_to: email,
          subject: `New Project Inquiry: ${service} — ${name}`,
          text: [
            `Name: ${name}`,
            `Email: ${email}`,
            `Company: ${inquiryRecord.company}`,
            `Service: ${service}`,
            `Budget: ${budget}`,
            "",
            "Project Details:",
            details,
          ].join("\n"),
        }),
      });
      if (!resendRes.ok) {
        throw new Error(`Resend delivery failed with ${resendRes.status}`);
      }
    }

    if (!webhookUrl && !resendApiKey) {
      // Development / pre-integration mode logs structured inquiry server-side.
      console.info("[DualSpark Inquiry Received]", inquiryRecord);
    }

    return NextResponse.json(
      {
        ok: true,
        inquiryId: inquiryRecord.id,
        message:
          "Thank you! Your project inquiry has been received. We will reply within 24 hours.",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[Contact API Error]", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Something went wrong submitting your inquiry. Please contact us via WhatsApp or dualsparkstudio@gmail.com.",
      },
      { status: 500 }
    );
  }
}
