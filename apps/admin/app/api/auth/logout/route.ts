import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000';
  try {
    const upstream = await fetch(`${apiUrl}/v1/auth/logout`, { method: 'POST', headers: { cookie: request.headers.get('cookie') ?? '' }, cache: 'no-store' });
    const response = new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } });
    const cookie = upstream.headers.get('set-cookie');
    if (cookie) response.headers.set('set-cookie', cookie);
    return response;
  } catch {
    return NextResponse.json({ error: 'Authentication service unavailable.' }, { status: 503 });
  }
}
