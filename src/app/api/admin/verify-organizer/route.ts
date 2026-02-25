import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { organizerId, verified } = await req.json();
  const organizer = await prisma.organizerProfile.update({ where: { userId: organizerId }, data: { verified } });
  return NextResponse.json(organizer);
}
