import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Ready for webhook / CRM / e-mail integration (Make, Zapier, Resend, etc.)
    console.info("[lead]", {
      email: body.email,
      company: body.company,
      revenue: body.revenue,
      challenge: body.challenge,
      stage: body.stage,
      at: new Date().toISOString(),
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}