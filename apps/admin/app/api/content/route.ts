import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000';
  try {
    const upstream = await fetch(`${apiUrl}/v1/content${request.nextUrl.search}`, { headers: { cookie: request.headers.get('cookie') ?? '' }, cache: 'no-store' });
    return new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } });
  } catch { return NextResponse.json({ error: 'Content service unavailable.' }, { status: 503 }); }
}

export async function POST(request: NextRequest) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000';
  try {
    const upstream = await fetch(`${apiUrl}/v1/content`, { method: 'POST', headers: { cookie: request.headers.get('cookie') ?? '', 'content-type': 'application/json' }, body: await request.text(), cache: 'no-store' });
    return new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } });
  } catch { return NextResponse.json({ error: 'Content service unavailable.' }, { status: 503 }); }
}
