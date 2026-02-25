import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function OrganizerDashboard() {
  const session = await auth();
  if (!session?.user?.id) return <p>Please sign in.</p>;

  const [profile, events] = await Promise.all([
    prisma.organizerProfile.findUnique({ where: { userId: session.user.id } }),
    prisma.event.findMany({ where: { organizerId: session.user.id }, include: { applications: true }, orderBy: { createdAt: 'desc' } })
  ]);

  return (
    <div>
      <h1>Organizer Dashboard</h1>
      <div className="card">
        <h2>Profile</h2>
        <p>{profile?.orgName}</p>
        <p>{profile?.verified ? 'Verified organizer' : 'Pending verification'}</p>
      </div>
      <div className="card">
        <h2>Create Event (JSON API)</h2>
        <p>POST to <code>/api/organizer/events</code> to create event records for admin review.</p>
      </div>
      <div className="card">
        <h2>Your Events & Applications</h2>
        {events.map((event) => <p key={event.id}>{event.title} — {event.published ? 'Published' : 'Pending'} — {event.applications.length} apps</p>)}
      </div>
    </div>
  );
}
