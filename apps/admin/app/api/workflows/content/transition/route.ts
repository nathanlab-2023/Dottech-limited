import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4001';
  try {
    const upstream = await fetch(`${apiUrl}/v1/workflows/content/transition`, { method: 'POST', headers: { cookie: request.headers.get('cookie') ?? '', 'content-type': 'application/json' }, body: await request.text(), cache: 'no-store' });
    return new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } });
  } catch { return NextResponse.json({ error: 'Content workflow service unavailable.' }, { status: 503 }); }
}
