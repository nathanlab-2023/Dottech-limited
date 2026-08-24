import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000';
  try {
    const upstream = await fetch(`${apiUrl}/v1/users/${params.id}/enable`, {
      method: 'POST',
      headers: { cookie: request.headers.get('cookie') ?? '', 'content-type': 'application/json' },
      cache: 'no-store',
    });
    return new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } });
  } catch {
    return NextResponse.json({ error: 'User service unavailable.' }, { status: 503 });
  }
}
