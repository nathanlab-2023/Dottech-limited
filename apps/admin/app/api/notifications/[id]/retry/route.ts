import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest, context: { params: { id: string } }) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4001';
  try { const upstream = await fetch(`${apiUrl}/v1/notifications/${context.params.id}/retry`, { method: 'POST', headers: { cookie: request.headers.get('cookie') ?? '' }, cache: 'no-store' }); return new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } }); } catch { return NextResponse.json({ error: 'Notification service unavailable.' }, { status: 503 }); }
}
