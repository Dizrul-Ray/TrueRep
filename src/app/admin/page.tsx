import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function AdminDashboard() {
  const session = await auth();
  if (session?.user?.role !== 'ADMIN') return <p>Admins only.</p>;

  const [pendingEvents, organizerQueue, reports, subs] = await Promise.all([
    prisma.event.findMany({ where: { published: false }, include: { organizer: { include: { organizerProfile: true } } } }),
    prisma.organizerProfile.findMany({ where: { verified: false }, include: { user: true } }),
    prisma.eventReport.findMany({ where: { status: 'OPEN' }, include: { event: true, reporter: true } }),
    prisma.subscription.findMany({ include: { user: true } })
  ]);

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <div className="card"><h2>Organizer Verification Queue</h2>{organizerQueue.map((o) => <p key={o.id}>{o.orgName} ({o.user.email})</p>)}</div>
      <div className="card"><h2>Event Review Queue</h2>{pendingEvents.map((e) => <p key={e.id}>{e.title} · {e.organizer.organizerProfile?.orgName}</p>)}</div>
      <div className="card"><h2>Moderation Queue</h2>{reports.map((r) => <p key={r.id}>{r.event.title} reported by {r.reporter.email}: {r.reason}</p>)}</div>
      <div className="card"><h2>Subscriptions</h2>{subs.map((s) => <p key={s.id}>{s.user.email} · {s.type} · {s.status}</p>)}</div>
    </div>
  );
}
