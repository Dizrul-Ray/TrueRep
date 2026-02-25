import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const form = await req.formData();
  const eventId = String(form.get('eventId'));
  const reason = String(form.get('reason'));
  await prisma.eventReport.create({ data: { eventId, reason, reporterUserId: session.user.id } });
  return NextResponse.redirect(new URL('/events', req.url));
}
