import { NextRequest, NextResponse } from 'next/server';

export async function PUT(request: NextRequest, context: { params: { id: string } }) {
  const apiUrl = process.env.API_URL ?? 'http://localhost:4000';
  try {
    const upstream = await fetch(`${apiUrl}/v1/projects/${context.params.id}/catalogue`, {
      method: 'PUT',
      headers: { cookie: request.headers.get('cookie') ?? '', 'content-type': 'application/json' },
      body: await request.text(),
      cache: 'no-store',
    });
    return new NextResponse(await upstream.text(), { status: upstream.status, headers: { 'content-type': 'application/json' } });
  } catch {
    return NextResponse.json({ error: 'Project catalogue service unavailable.' }, { status: 503 });
  }
}
