import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from '@/lib/auth';
import { canAccess } from '@/lib/rbac';

export default auth((req: NextRequest & { auth: any }) => {
  const role = req.auth?.user?.role;
  const path = req.nextUrl.pathname;

  if (path.startsWith('/admin') && !canAccess(role, 'admin')) return NextResponse.redirect(new URL('/login', req.url));
  if (path.startsWith('/organizer') && !canAccess(role, 'organizer')) return NextResponse.redirect(new URL('/login', req.url));
  if (path.startsWith('/vendor') && !canAccess(role, 'vendor')) return NextResponse.redirect(new URL('/login', req.url));

  return NextResponse.next();
});

export const config = { matcher: ['/admin/:path*', '/organizer/:path*', '/vendor/:path*'] };
