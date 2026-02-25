import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await req.json();

  const sub = await prisma.subscription.findFirst({ where: { userId: session.user.id, type: 'vendor', status: 'active' } });
  if (!sub) return NextResponse.json({ error: 'Vendor Pro required' }, { status: 402 });

  const saved = await prisma.savedSearch.create({
    data: { vendorUserId: session.user.id, filters: body.filters, frequency: body.frequency || 'DAILY' }
  });

  return NextResponse.json(saved);
}
