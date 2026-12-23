import { NextResponse } from "next/server";

const windows = new Map();

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value, max = 3000) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function rateLimited(ip) {
  const now = Date.now();
  const windowStart = windows.get(ip);
  if (!windowStart || now - windowStart.started > 60_000) {
    windows.set(ip, { started: now, count: 1 });
    return false;
  }
  windowStart.count += 1;
  return windowStart.count > 5;
}

export async function POST(request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (rateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }

    const body = await request.json();
    if (clean(body.website) || clean(body.honeyPot)) {
      return NextResponse.json({ ok: true });
    }

    const mode = body.mode === "inquiry" ? "inquiry" : "general";
    const name = clean(body.name, 120);
    const email = clean(body.email, 180);
    const message = clean(body.message, 5000);

    if (!name || !email || !emailPattern.test(email) || !message) {
      return NextResponse.json({ error: "Please provide a valid name, email and message." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    if (!apiKey || !to || !from) {
      console.error("Contact email environment variables are not configured.");
      return NextResponse.json({ error: "Email delivery is not configured yet." }, { status: 503 });
    }

    const details = mode === "inquiry"
      ? [
          ["Inquiry type", body.opportunity],
          ["Project / job title", body.title],
          ["Description", body.description],
          ["Responsibilities", body.responsibilities],
          ["Technologies", body.technologies],
          ["Timeline", body.timeline],
          ["Budget", body.budget],
          ["Collaboration", body.collaboration],
          ["Organization", body.organization],
          ["Company website", body.companyWebsite],
          ["Additional message", body.message],
        ]
      : [
          ["Subject", body.subject],
          ["Message", body.message],
        ];

    const text = details
      .map(([label, value]) => `${label}: ${clean(value, 3000) || "Not provided"}`)
      .join("\n");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: mode === "inquiry" ? `Portfolio inquiry from ${name}` : `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${text}`,
      }),
    });

    if (!response.ok) {
      const providerMessage = await response.text();
      console.error("Resend delivery failed", response.status, providerMessage);
      return NextResponse.json({ error: "Unable to send your message right now." }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Inquiry submission failed", error);
    return NextResponse.json({ error: "Unable to process your request." }, { status: 500 });
  }
}
