import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000';
  try { const upstream = await fetch(`${apiUrl}/v1/admin/services${request.nextUrl.search}`, { headers: { cookie: request.headers.get('cookie') ?? '' }, cache: 'no-store' }); return new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } }); }
  catch { return NextResponse.json({ error: 'Service catalogue unavailable.' }, { status: 503 }); }
}
export async function POST(request: NextRequest) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000';
  try { const upstream = await fetch(`${apiUrl}/v1/admin/services`, { method: 'POST', headers: { cookie: request.headers.get('cookie') ?? '', 'content-type': 'application/json' }, body: await request.text() }); return new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } }); }
  catch { return NextResponse.json({ error: 'Service catalogue unavailable.' }, { status: 503 }); }
}
