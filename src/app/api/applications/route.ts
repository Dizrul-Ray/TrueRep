import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const form = await req.formData();
  const eventId = String(form.get('eventId'));

  const profile = await prisma.vendorProfile.findUnique({ where: { userId: session.user.id } });
  const answers = { bio: profile?.bio, categories: profile?.categories ?? [] };

  const app = await prisma.application.upsert({
    where: { eventId_vendorUserId: { eventId, vendorUserId: session.user.id } },
    update: { answers },
    create: { eventId, vendorUserId: session.user.id, answers }
  });

  return NextResponse.json({ ok: true, applicationId: app.id });
}
