import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { eventFilterSchema } from '@/lib/validation';
import { EventFilters } from '@/components/EventFilters';

export default async function EventsPage({ searchParams }: { searchParams: Record<string, string | string[] | undefined> }) {
  const parsed = eventFilterSchema.safeParse(searchParams);
  const filters = parsed.success ? parsed.data : { sort: 'soonest' as const };

  const orderBy =
    filters.sort === 'deadline' ? { deadline: 'asc' as const } :
    filters.sort === 'cheapest' ? { fee: 'asc' as const } :
    filters.sort === 'newest' ? { createdAt: 'desc' as const } :
    { startDate: 'asc' as const };

  const events = await prisma.event.findMany({
    where: {
      published: true,
      city: filters.city || undefined,
      state: filters.state || undefined,
      fee: { gte: filters.minFee, lte: filters.maxFee },
      juried: filters.juried ? filters.juried === 'yes' : undefined,
      electricity: filters.electricity ? filters.electricity === 'yes' : undefined,
      OR: filters.q ? [
        { title: { contains: filters.q, mode: 'insensitive' } },
        { description: { contains: filters.q, mode: 'insensitive' } }
      ] : undefined
    },
    include: { organizer: { include: { organizerProfile: true } } },
    take: 50,
    orderBy
  });

  const mapMode = searchParams.view === 'map';

  return (
    <div>
      <h1>Discover Events</h1>
      <EventFilters />
      <p><Link href={`/events?${new URLSearchParams({ ...Object.fromEntries(Object.entries(searchParams).map(([k,v])=>[k,String(v)])), view: mapMode ? 'list' : 'map' }).toString()}`}>{mapMode ? 'Switch to list view' : 'Switch to map view'}</Link></p>
      {mapMode && <div className="card"><h3>Map view (MVP)</h3><p>Pin dataset with lat/lng is loaded; integrate Mapbox/Leaflet key to render real map.</p><pre>{JSON.stringify(events.map((e) => ({ id: e.id, title: e.title, lat: e.lat, lng: e.lng })), null, 2)}</pre></div>}
      {events.map((event) => (
        <div className="card" key={event.id}>
          <h3><Link href={`/events/${event.id}`}>{event.title}</Link></h3>
          <p>{event.city}, {event.state} · ${event.fee} · {new Date(event.startDate).toLocaleDateString()}</p>
          <p>Organizer: {event.organizer.organizerProfile?.orgName} {event.organizer.organizerProfile?.verified && <span className="badge">Verified</span>}</p>
        </div>
      ))}
    </div>
  );
}
