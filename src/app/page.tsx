import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>TrueRep Local</h1>
      <p>A vendor-first platform to discover local markets and apply faster with reusable profiles.</p>
      <div className="grid">
        <div className="card"><h3>Find Events Early</h3><p>Search by city, dates, fees, categories, and amenities.</p></div>
        <div className="card"><h3>Application Vault</h3><p>Store profile info, photos, and docs once, then reuse.</p></div>
        <div className="card"><h3>Verified Organizers</h3><p>Admin moderation and organizer verification increase trust.</p></div>
      </div>
      <p><Link href="/events">Browse events</Link> · <Link href="/pricing">View pricing</Link></p>
    </div>
  );
}
