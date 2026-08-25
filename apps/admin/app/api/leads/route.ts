import { NextRequest, NextResponse } from 'next/server';

async function proxy(request: NextRequest) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000';
  const upstream = await fetch(`${apiUrl}/v1/leads${request.nextUrl.search}`, {
    method: request.method,
    headers: { 'content-type': request.headers.get('content-type') ?? 'application/json', cookie: request.headers.get('cookie') ?? '' },
    body: request.method === 'GET' ? undefined : await request.text(),
    cache: 'no-store',
  });
  const response = new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } });
  const setCookie = upstream.headers.get('set-cookie');
  if (setCookie) response.headers.set('set-cookie', setCookie);
  return response;
}

export async function GET(request: NextRequest) {
  try { return await proxy(request); } catch { return NextResponse.json({ error: 'Lead service unavailable.' }, { status: 503 }); }
}

export async function POST(request: NextRequest) {
  try { return await proxy(request); } catch { return NextResponse.json({ error: 'Lead service unavailable.' }, { status: 503 }); }
}
