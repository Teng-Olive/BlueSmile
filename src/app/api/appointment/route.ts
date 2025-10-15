import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function GET() {
  return NextResponse.json({ ok: true, route: "/api/appointment" });
}

export async function POST(req: Request) {
  try {
    const { name, phone, email, message } = await req.json();
    if (!name || !phone || !email || !message) {
      return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json({ ok: false, error: "Server email not configured (RESEND_API_KEY missing)" }, { status: 500 });
    }

    // Load recipient/sender from env
    const TO_EMAIL = process.env.TO_EMAIL || "teng@brigelabs.tech";
    const FROM_EMAIL = process.env.FROM_EMAIL || "onboarding@resend.dev"; // use verified domain in production

    if (!TO_EMAIL || !FROM_EMAIL) {
      return NextResponse.json({ ok: false, error: "Server email not configured (TO_EMAIL or FROM_EMAIL missing)" }, { status: 500 });
    }

    // Basic server-side log (visible in dev terminal)
    console.log("[appointment] incoming:", { name, phone, email, TO_EMAIL, FROM_EMAIL });

    const result = await resend.emails.send({
      from: `BlueSmile <${FROM_EMAIL}>`,
      to: [TO_EMAIL],
      replyTo: email,
      subject: "New Appointment Request",
      text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`,
    });
    return NextResponse.json({ ok: true, id: result.data?.id });
  } catch (err: unknown) {
    console.error("[appointment] error:", err);
    const message = err instanceof Error ? err.message : "Unexpected server error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
