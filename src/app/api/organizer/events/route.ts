import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { createEventSchema } from '@/lib/validation';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id || (session.user.role !== 'ORGANIZER' && session.user.role !== 'ADMIN')) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = createEventSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const event = await prisma.event.create({ data: { ...parsed.data, organizerId: session.user.id, startDate: new Date(parsed.data.startDate), endDate: new Date(parsed.data.endDate), deadline: new Date(parsed.data.deadline), published: false, indoor: true, outdoor: true, juried: false, electricity: false } });
  return NextResponse.json(event, { status: 201 });
}
