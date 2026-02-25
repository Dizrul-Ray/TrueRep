import { NextResponse } from 'next/server';

export async function POST() {
  if (!process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ ok: true, note: 'Webhook disabled in dev' });
  }
  return NextResponse.json({ ok: true });
}
