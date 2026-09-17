import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { assertIntakePayload, isContentStatus, isLeadStatus } from '@dottech/validators';
import { authenticateCredentials, createContentRecord, createLeadRecord, createPublicConsultation, createPublicEnquiry, createStaffUser, disableStaffUser, getAnalyticsSummary, getContentRecord, getLeadRecord, getSessionUser, getOrganization, getProject, listAdminSettings, listAuditLogs, listConsultations, listContacts, listContentRecords, listEnquiries, listLeadRecords, listNotificationTemplates, listNotifications, listOrganizations, listProjects, listPublishedContent, listUsers, recordAnalyticsEvent, retryNotification, revokeSession, transitionContentRecord, transitionLeadRecord, updateAdminSettings, updateContentRecord, updateMilestone } from '@dottech/database';
import { assertCan } from '@dottech/auth';

const port = Number(process.env.PORT ?? 4000);

function send(response: ServerResponse, status: number, body: unknown, headers: Record<string, string> = {}) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'access-control-allow-origin': process.env.CORS_ORIGIN ?? 'http://localhost:3001', 'access-control-allow-headers': 'content-type, authorization', 'access-control-allow-methods': 'GET,POST,PUT,PATCH,OPTIONS', ...headers });
  response.end(JSON.stringify(body));
}

function sessionToken(request: IncomingMessage) {
  const cookies = request.headers.cookie?.split(';').map((cookie) => cookie.trim()) ?? [];
  return cookies.find((cookie) => cookie.startsWith('dottech_session='))?.split('=').slice(1).join('=') ?? null;
}

async function requireUser(request: IncomingMessage) {
  const token = sessionToken(request);
  if (!token) throw Object.assign(new Error('Authentication required.'), { status: 401 });
  const user = await getSessionUser(token);
  if (!user) throw Object.assign(new Error('Session is invalid or expired.'), { status: 401 });
  return user;
}

async function readJson(request: IncomingMessage) {
  let raw = '';
  for await (const chunk of request) raw += chunk;
  if (!raw) return {};
  try { return JSON.parse(raw) as Record<string, unknown>; } catch { throw new Error('Request body must be valid JSON.'); }
}

async function handle(request: IncomingMessage, response: ServerResponse) {
  if (request.method === 'OPTIONS') return send(response, 204, null);
  const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);

  if (request.method === 'GET' && url.pathname === '/health') return send(response, 200, { status: 'ok', service: 'dottech-api', timestamp: new Date().toISOString(), databaseConfigured: Boolean(process.env.DATABASE_URL) });

  if (request.method === 'GET' && url.pathname === '/v1/content/published') {
    try {
      const type = url.searchParams.get('type')?.trim() || undefined;
      const requestedLimit = Number(url.searchParams.get('limit') ?? 6);
      const limit = Number.isFinite(requestedLimit) ? Math.min(20, Math.max(1, Math.trunc(requestedLimit))) : 6;
      const items = await listPublishedContent({ type, limit });
      return send(response, 200, { items });
    } catch (error) {
      return send(response, error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 500, { error: error instanceof Error ? error.message : 'Unable to load published content.' });
    }
  }

  if (request.method === 'POST' && url.pathname === '/v1/analytics/events') {
    const body = await readJson(request);
    if (typeof body.name !== 'string' || !body.name.trim()) return send(response, 400, { error: 'Event name is required.' });
    try { return send(response, 201, { event: await recordAnalyticsEvent({ name: body.name, path: typeof body.path === 'string' ? body.path : undefined, source: typeof body.source === 'string' ? body.source : undefined, sessionKey: typeof body.sessionKey === 'string' ? body.sessionKey : undefined, metadata: body.metadata && typeof body.metadata === 'object' ? body.metadata as Record<string, unknown> : undefined }) }); }
    catch (error) { return send(response, error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400, { error: error instanceof Error ? error.message : 'Unable to record analytics event.' }); }
  }

  if (request.method === 'GET' && url.pathname === '/v1/workflows') return send(response, 200, { content: ['DRAFT -> IN_REVIEW -> APPROVED -> PUBLISHED', 'PUBLISHED -> UNPUBLISHED -> ARCHIVED'], lead: ['NEW -> ASSIGNED -> BEING_QUALIFIED', 'BEING_QUALIFIED -> QUALIFIED / NURTURE / NEEDS_INFORMATION / DUPLICATE / UNQUALIFIED'] });

  if (request.method === 'GET' && url.pathname === '/v1/analytics') {
    try { const user = await requireUser(request); assertCan(user.role, 'analytics', 'read'); const days = Math.min(365, Math.max(1, Number(url.searchParams.get('days') ?? 30))); return send(response, 200, { summary: await getAnalyticsSummary({ since: new Date(Date.now() - days * 86400000) }) }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load analytics.' }); }
  }

  if (request.method === 'POST' && (url.pathname === '/v1/enquiries' || url.pathname === '/v1/consultations')) {
    const body = await readJson(request);
    const kind = url.pathname === '/v1/enquiries' ? 'enquiry' : 'consultation';
    try {
      assertIntakePayload(body, kind);
      const result = kind === 'enquiry' ? await createPublicEnquiry(body as { name: string; email: string; phone?: string; organization?: string; serviceInterest: string; message: string; source?: string }) : await createPublicConsultation(body as { name: string; email: string; phone?: string; organization?: string; objective: string; timing?: string });
      return send(response, 201, { result });
    } catch (error) { return send(response, error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400, { error: error instanceof Error ? error.message : 'Unable to save intake record.' }); }
  }

  if (request.method === 'POST' && url.pathname === '/v1/content') {
    try {
      const user = await requireUser(request); assertCan(user.role, 'content', 'create'); const body = await readJson(request);
      if (typeof body.type !== 'string' || typeof body.title !== 'string' || typeof body.slug !== 'string') return send(response, 400, { error: 'type, title and slug are required.' });
      const record = await createContentRecord({ type: body.type, title: body.title, slug: body.slug, body: body.body && typeof body.body === 'object' ? body.body as Record<string, unknown> : {}, authorId: user.id });
      return send(response, 201, { record });
    } catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400), { error: error instanceof Error ? error.message : 'Unable to create content.' }); }
  }

  if (request.method === 'POST' && url.pathname === '/v1/leads') {
    try {
      const user = await requireUser(request); assertCan(user.role, 'leads', 'create'); const body = await readJson(request);
      if (typeof body.name !== 'string' || typeof body.email !== 'string' || typeof body.serviceInterest !== 'string' || !body.name.trim() || !body.email.trim() || !body.serviceInterest.trim()) return send(response, 400, { error: 'name, email and serviceInterest are required.' });
      const record = await createLeadRecord({ name: body.name, email: body.email, phone: typeof body.phone === 'string' ? body.phone : undefined, organization: typeof body.organization === 'string' ? body.organization : undefined, serviceInterest: body.serviceInterest, source: typeof body.source === 'string' ? body.source : undefined, ownerId: typeof body.ownerId === 'string' ? body.ownerId : undefined, followUpAt: typeof body.followUpAt === 'string' && body.followUpAt ? new Date(body.followUpAt) : undefined, actorId: user.id });
      return send(response, 201, { record });
    } catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400), { error: error instanceof Error ? error.message : 'Unable to create lead.' }); }
  }
