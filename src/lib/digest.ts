import { prisma } from './prisma';

export async function runDigestJob() {
  const searches = await prisma.savedSearch.findMany({ include: { vendor: true } });
  for (const search of searches) {
    const filters = search.filters as any;
    const events = await prisma.event.findMany({
      where: {
        published: true,
        city: filters.city || undefined,
        deadline: { gte: new Date() }
      },
      take: 10,
      orderBy: { createdAt: 'desc' }
    });

    if (!process.env.SMTP_HOST) {
      console.log(`[Digest:${search.frequency}] ${search.vendor.email}: ${events.map((e) => e.title).join(', ')}`);
    }

    await prisma.savedSearch.update({ where: { id: search.id }, data: { lastSentAt: new Date() } });
  }
}
