import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const isPublic = request.nextUrl.pathname === '/login' || request.nextUrl.pathname.startsWith('/api/auth') || request.nextUrl.pathname === '/api/leads' || request.nextUrl.pathname.startsWith('/api/leads/') || request.nextUrl.pathname === '/api/content' || request.nextUrl.pathname.startsWith('/api/content/') || request.nextUrl.pathname === '/api/enquiries' || request.nextUrl.pathname === '/api/consultations' || request.nextUrl.pathname === '/api/audit' || request.nextUrl.pathname === '/api/users' || request.nextUrl.pathname.startsWith('/api/users/') || request.nextUrl.pathname === '/api/organizations' || request.nextUrl.pathname.startsWith('/api/organizations/') || request.nextUrl.pathname === '/api/contacts' || request.nextUrl.pathname === '/api/projects' || request.nextUrl.pathname.startsWith('/api/projects/') || request.nextUrl.pathname === '/api/notifications' || request.nextUrl.pathname.startsWith('/api/notifications/') || request.nextUrl.pathname === '/api/notification-templates' || request.nextUrl.pathname === '/api/analytics' || request.nextUrl.pathname.startsWith('/api/workflows/');
  const hasSession = Boolean(request.cookies.get('dottech_session')?.value);
  if (!isPublic && !hasSession) {
    const login = new URL('/login', request.url);
    login.searchParams.set('next', request.nextUrl.pathname);
    return NextResponse.redirect(login);
  }
  if (request.nextUrl.pathname === '/login' && hasSession) return NextResponse.redirect(new URL('/dashboard', request.url));
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'] };