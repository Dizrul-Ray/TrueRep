import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { eventId, published } = await req.json();
  const event = await prisma.event.update({ where: { id: eventId }, data: { published } });
  return NextResponse.json(event);
}
