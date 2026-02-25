import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';

export default async function EventDetail({ params }: { params: { id: string } }) {
  const event = await prisma.event.findUnique({
    where: { id: params.id },
    include: { organizer: { include: { organizerProfile: true } } }
  });
  if (!event) notFound();

  return (
    <div className="card">
      <h1>{event.title}</h1>
      <p>{event.description}</p>
      <p>{event.city}, {event.state} · {new Date(event.startDate).toLocaleDateString()} - {new Date(event.endDate).toLocaleDateString()}</p>
      <p>Deadline: {new Date(event.deadline).toLocaleDateString()} · Fee: ${event.fee}</p>
      <p>Organizer: {event.organizer.organizerProfile?.orgName} {event.organizer.organizerProfile?.verified && <span className="badge">Verified</span>}</p>
      <p>Amenities: {event.amenities.join(', ')} | Categories: {event.categories.join(', ')}</p>
      {event.applicationType === 'IN_APP'
        ? <form action="/api/applications" method="post"><input type="hidden" name="eventId" value={event.id} /><button>Apply in-app</button></form>
        : <a href={event.externalApplyUrl ?? '#'}>Apply externally</a>}
      <form action="/api/events/report" method="post"><input type="hidden" name="eventId" value={event.id} /><input name="reason" placeholder="Report reason" /><button>Report event</button></form>
    </div>
  );
}
