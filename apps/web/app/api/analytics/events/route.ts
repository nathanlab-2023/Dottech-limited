import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000';
  try {
    const body = await request.text();
    const upstream = await fetch(`${apiUrl}/v1/analytics/events`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body,
      cache: 'no-store',
    });
    return new NextResponse(await upstream.text(), {
      status: upstream.status,
      headers: { 'content-type': 'application/json' },
    });
  } catch {
    return NextResponse.json({ error: 'Analytics service unavailable.' }, { status: 503 });
  }
}
