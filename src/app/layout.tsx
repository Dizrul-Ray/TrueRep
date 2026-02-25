import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="nav">
          <Link href="/">TrueRep Local</Link>
          <div>
            <Link href="/events">Events</Link> | <Link href="/pricing">Pricing</Link> | <Link href="/vendor">Vendor</Link> | <Link href="/organizer">Organizer</Link> | <Link href="/admin">Admin</Link>
          </div>
        </nav>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
