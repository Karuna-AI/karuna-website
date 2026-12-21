import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, role, city } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 });
    }

    // TODO: wire up to your email/CRM service (e.g. Resend, Mailchimp, Airtable)
    // For now, log and return success so the form works locally
    console.log("New waitlist signup:", { name, email, role, city, at: new Date().toISOString() });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
