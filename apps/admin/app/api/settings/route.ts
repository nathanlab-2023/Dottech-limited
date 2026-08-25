import { NextRequest, NextResponse } from 'next/server';

const API_URL = process.env.API_URL ?? 'http://api:4000';

export async function GET(request: NextRequest) {
  const response = await fetch(`${API_URL}/v1/settings${request.nextUrl.search}`, {
    headers: { cookie: request.headers.get('cookie') ?? '' },
    cache: 'no-store',
  });
  return new NextResponse(await response.text(), { status: response.status, headers: { 'content-type': 'application/json' } });
}

export async function PATCH(request: NextRequest) {
  const response = await fetch(`${API_URL}/v1/settings`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json', cookie: request.headers.get('cookie') ?? '' },
    body: await request.text(),
    cache: 'no-store',
  });
  return new NextResponse(await response.text(), { status: response.status, headers: { 'content-type': 'application/json' } });
}
