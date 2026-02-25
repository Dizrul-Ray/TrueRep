import { NextResponse } from 'next/server';

export async function POST() {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: 'Payments disabled' }, { status: 503 });
  }
  return NextResponse.json({ checkoutUrl: '/stub-checkout' });
}
