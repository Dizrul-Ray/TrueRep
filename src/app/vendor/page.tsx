import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export default async function VendorDashboard() {
  const session = await auth();
  if (!session?.user?.id) return <p>Please sign in.</p>;

  const [profile, apps, searches] = await Promise.all([
    prisma.vendorProfile.findUnique({ where: { userId: session.user.id } }),
    prisma.application.findMany({ where: { vendorUserId: session.user.id }, include: { event: true } }),
    prisma.savedSearch.findMany({ where: { vendorUserId: session.user.id } })
  ]);

  return (
    <div>
      <h1>Vendor Dashboard</h1>
      <div className="card">
        <h2>Profile Vault</h2>
        <p>Name: {profile?.displayName ?? 'Not set'}</p>
        <p>Categories: {profile?.categories?.join(', ') ?? 'None'}</p>
        <p>Gallery items: {profile?.gallery?.length ?? 0}</p>
        <p>Documents enabled for Pro vendors.</p>
      </div>
      <div className="card">
        <h2>Application Packet</h2>
        <p>Reusable packet share URL: <code>/vendor/packet/{session.user.id}</code> (organizer/admin or token link only)</p>
      </div>
      <div className="card">
        <h2>Saved Searches</h2>
        <p>Total saved searches: {searches.length}</p>
        <form action="/api/saved-searches" method="post">
          <button>Save current search (Pro)</button>
        </form>
      </div>
      <div className="card">
        <h2>Applications</h2>
        {apps.map((app) => <p key={app.id}>{app.event.title} — {app.status}</p>)}
      </div>
    </div>
  );
}
