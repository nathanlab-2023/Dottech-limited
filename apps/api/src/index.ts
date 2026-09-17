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
      return send(response, 200, { items: await listPublishedContent({ type, limit }) });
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

  if (request.method === 'GET' && (url.pathname === '/v1/leads' || url.pathname === '/v1/content')) {
    try {
      const user = await requireUser(request); assertCan(user.role, url.pathname === '/v1/leads' ? 'leads' : 'content', 'read');
      const page = Math.max(1, Number(url.searchParams.get('page') ?? 1)); const pageSize = Math.min(100, Math.max(1, Number(url.searchParams.get('pageSize') ?? 25))); const search = url.searchParams.get('search') ?? undefined; const status = url.searchParams.get('status') ?? undefined;
      const result = url.pathname === '/v1/leads' ? await listLeadRecords({ search, status: status as never, page, pageSize }) : await listContentRecords({ search, status: status as never, page, pageSize });
      return send(response, 200, result);
    } catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load records.' }); }
  }

  if (request.method === 'GET' && (url.pathname === '/v1/enquiries' || url.pathname === '/v1/consultations')) {
    try {
      const user = await requireUser(request); assertCan(user.role, 'leads', 'read'); const page = Math.max(1, Number(url.searchParams.get('page') ?? 1)); const pageSize = Math.min(100, Math.max(1, Number(url.searchParams.get('pageSize') ?? 25))); const search = url.searchParams.get('search') ?? undefined;
      const result = url.pathname === '/v1/enquiries' ? await listEnquiries({ search, page, pageSize }) : await listConsultations({ search, status: url.searchParams.get('status') ?? undefined, page, pageSize }); return send(response, 200, result);
    } catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load intake records.' }); }
  }

  const detailMatch = url.pathname.match(/^\/v1\/(leads|content)\/([^/]+)$/);
  if (request.method === 'GET' && detailMatch) {
    try { const user = await requireUser(request); const resource = detailMatch[1] === 'leads' ? 'leads' : 'content'; assertCan(user.role, resource, 'read'); const record = resource === 'leads' ? await getLeadRecord(detailMatch[2]) : await getContentRecord(detailMatch[2]); return record ? send(response, 200, { record }) : send(response, 404, { error: 'Record not found.' }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load record.' }); }
  }

  if (request.method === 'PUT' && detailMatch && detailMatch[1] === 'content') {
    try {
      const user = await requireUser(request); assertCan(user.role, 'content', 'update'); const body = await readJson(request);
      if (typeof body.type !== 'string' || typeof body.title !== 'string' || typeof body.slug !== 'string') return send(response, 400, { error: 'type, title and slug are required.' });
      const record = await updateContentRecord({ id: detailMatch[2], type: body.type, title: body.title, slug: body.slug, body: body.body && typeof body.body === 'object' ? body.body as Record<string, unknown> : {}, actorId: user.id }); return send(response, 200, { record });
    } catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400), { error: error instanceof Error ? error.message : 'Unable to update content.' }); }
  }

  if (request.method === 'GET' && url.pathname === '/v1/audit') {
    try { const user = await requireUser(request); assertCan(user.role, 'audit', 'read'); return send(response, 200, await listAuditLogs({ search: url.searchParams.get('search') ?? undefined, page: Math.max(1, Number(url.searchParams.get('page') ?? 1)) })); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load audit history.' }); }
  }

  if (request.method === 'GET' && url.pathname === '/v1/settings') {
    try { const user = await requireUser(request); assertCan(user.role, 'settings', 'read'); return send(response, 200, { items: await listAdminSettings(url.searchParams.get('category') ?? undefined) }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load settings.' }); }
  }

  if (request.method === 'PATCH' && url.pathname === '/v1/settings') {
    try { const user = await requireUser(request); assertCan(user.role, 'settings', 'update'); const body = await readJson(request); const updates = body.updates && typeof body.updates === 'object' && !Array.isArray(body.updates) ? body.updates as Record<string, unknown> : {}; return send(response, 200, { items: await updateAdminSettings({ updates, actorId: user.id }) }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400), { error: error instanceof Error ? error.message : 'Unable to update settings.' }); }
  }

  if (request.method === 'GET' && url.pathname === '/v1/users') {
    try { const user = await requireUser(request); assertCan(user.role, 'users', 'read'); return send(response, 200, await listUsers({ search: url.searchParams.get('search') ?? undefined })); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load users.' }); }
  }

  if (request.method === 'GET' && (url.pathname === '/v1/notifications' || url.pathname === '/v1/notification-templates')) {
    try { const user = await requireUser(request); assertCan(user.role, 'notifications', 'read'); const result = url.pathname === '/v1/notifications' ? await listNotifications({ search: url.searchParams.get('search') ?? undefined, status: url.searchParams.get('status') ?? undefined }) : await listNotificationTemplates(); return send(response, 200, { items: result }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load notifications.' }); }
  }

  const notificationRetryMatch = url.pathname.match(/^\/v1\/notifications\/([^/]+)\/retry$/);
  if (request.method === 'POST' && notificationRetryMatch) {
    try { const user = await requireUser(request); assertCan(user.role, 'notifications', 'manage'); return send(response, 200, { notification: await retryNotification(notificationRetryMatch[1], user.id) }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400), { error: error instanceof Error ? error.message : 'Unable to retry notification.' }); }
  }

  if (request.method === 'GET' && (url.pathname === '/v1/organizations' || url.pathname === '/v1/contacts')) {
    try { const user = await requireUser(request); assertCan(user.role, 'leads', 'read'); const common = { search: url.searchParams.get('search') ?? undefined, page: Math.max(1, Number(url.searchParams.get('page') ?? 1)) }; return send(response, 200, url.pathname === '/v1/organizations' ? await listOrganizations(common) : await listContacts(common)); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load CRM records.' }); }
  }

  const organizationMatch = url.pathname.match(/^\/v1\/organizations\/([^/]+)$/);
  if (request.method === 'GET' && organizationMatch) {
    try { const user = await requireUser(request); assertCan(user.role, 'leads', 'read'); const record = await getOrganization(organizationMatch[1]); return record ? send(response, 200, { record }) : send(response, 404, { error: 'Organization not found.' }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load organization.' }); }
  }

  if (request.method === 'GET' && url.pathname === '/v1/projects') {
    try { const user = await requireUser(request); assertCan(user.role, 'projects', 'read'); return send(response, 200, await listProjects({ search: url.searchParams.get('search') ?? undefined })); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load projects.' }); }
  }

  const projectMatch = url.pathname.match(/^\/v1\/projects\/([^/]+)$/);
  if (request.method === 'GET' && projectMatch) {
    try { const user = await requireUser(request); assertCan(user.role, 'projects', 'read'); const record = await getProject(projectMatch[1]); return record ? send(response, 200, { record }) : send(response, 404, { error: 'Project not found.' }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 403), { error: error instanceof Error ? error.message : 'Unable to load project.' }); }
  }

  const milestoneMatch = url.pathname.match(/^\/v1\/projects\/milestones\/([^/]+)$/);
  if (request.method === 'POST' && milestoneMatch) {
    try { const user = await requireUser(request); assertCan(user.role, 'projects', 'update'); const body = await readJson(request); if (typeof body.status !== 'string' || !['PLANNED', 'IN_PROGRESS', 'BLOCKED', 'COMPLETE'].includes(body.status)) return send(response, 400, { error: 'A valid milestone status is required.' }); return send(response, 200, { result: await updateMilestone({ id: milestoneMatch[1], status: body.status as never, actorId: user.id, reason: typeof body.reason === 'string' ? body.reason : undefined }) }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400), { error: error instanceof Error ? error.message : 'Unable to update milestone.' }); }
  }

  if (request.method === 'POST' && url.pathname === '/v1/users') {
    try { const user = await requireUser(request); assertCan(user.role, 'users', 'manage'); const body = await readJson(request); if (typeof body.email !== 'string' || typeof body.name !== 'string' || typeof body.password !== 'string' || typeof body.role !== 'string') return send(response, 400, { error: 'email, name, password and role are required.' }); const created = await createStaffUser({ email: body.email, name: body.name, password: body.password, role: body.role as never, actorId: user.id }); return send(response, 201, { user: created }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400), { error: error instanceof Error ? error.message : 'Unable to create user.' }); }
  }

  const userDisableMatch = url.pathname.match(/^\/v1\/users\/([^/]+)\/disable$/);
  if (request.method === 'POST' && userDisableMatch) {
    try { const user = await requireUser(request); assertCan(user.role, 'users', 'manage'); const body = await readJson(request); if (typeof body.reason !== 'string' || !body.reason.trim()) return send(response, 400, { error: 'A disable reason is required.' }); return send(response, 200, { user: await disableStaffUser({ id: userDisableMatch[1], actorId: user.id, reason: body.reason }) }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 400), { error: error instanceof Error ? error.message : 'Unable to disable user.' }); }
  }

  if (request.method === 'POST' && url.pathname === '/v1/auth/login') {
    const body = await readJson(request); if (typeof body.email !== 'string' || typeof body.password !== 'string') return send(response, 400, { error: 'email and password are required.' });
    try { const result = await authenticateCredentials(body.email, body.password); if (!result) return send(response, 401, { error: 'Invalid credentials.' }); return send(response, 200, { user: result.user }, { 'set-cookie': `dottech_session=${result.token}; HttpOnly; Path=/; SameSite=Lax; Max-Age=28800${process.env.NODE_ENV === 'production' ? '; Secure' : ''}` }); }
    catch (error) { return send(response, 503, { error: error instanceof Error ? error.message : 'Authentication service unavailable.' }); }
  }

  if (request.method === 'GET' && url.pathname === '/v1/auth/me') {
    try { const user = await requireUser(request); return send(response, 200, { user: { id: user.id, email: user.email, name: user.name, role: user.role } }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? 503, { error: error instanceof Error ? error.message : 'Authentication service unavailable.' }); }
  }

  if (request.method === 'POST' && url.pathname === '/v1/auth/logout') {
    const token = sessionToken(request); if (token) { try { await revokeSession(token); } catch { /* safe logout */ } }
    return send(response, 200, { ok: true }, { 'set-cookie': 'dottech_session=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0' });
  }

  if (request.method === 'POST' && url.pathname === '/v1/workflows/content/transition') {
    const body = await readJson(request); if (typeof body.from !== 'string' || typeof body.to !== 'string' || !isContentStatus(body.from) || !isContentStatus(body.to)) return send(response, 400, { error: 'from and to must be valid content statuses.' });
    try { if (typeof body.id !== 'string') return send(response, 400, { error: 'id is required for a persisted content transition.' }); const user = await requireUser(request); assertCan(user.role, 'content', body.to === 'PUBLISHED' || body.to === 'SCHEDULED' ? 'publish' : body.to === 'APPROVED' ? 'approve' : 'update'); return send(response, 200, { record: await transitionContentRecord({ id: body.id, to: body.to, actorId: user.id, reason: typeof body.reason === 'string' ? body.reason : undefined }) }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 422), { error: error instanceof Error ? error.message : 'Invalid transition.' }); }
  }

  if (request.method === 'POST' && url.pathname === '/v1/workflows/lead/transition') {
    const body = await readJson(request); if (typeof body.from !== 'string' || typeof body.to !== 'string' || !isLeadStatus(body.from) || !isLeadStatus(body.to)) return send(response, 400, { error: 'from and to must be valid lead statuses.' });
    try { if (typeof body.id !== 'string') return send(response, 400, { error: 'id is required for a persisted lead transition.' }); const user = await requireUser(request); assertCan(user.role, 'leads', body.to === 'ASSIGNED' ? 'assign' : 'update'); return send(response, 200, { record: await transitionLeadRecord({ id: body.id, to: body.to, actorId: user.id, reason: typeof body.reason === 'string' ? body.reason : undefined }) }); }
    catch (error) { return send(response, (error as { status?: number }).status ?? (error instanceof Error && /DATABASE_URL|database/i.test(error.message) ? 503 : 422), { error: error instanceof Error ? error.message : 'Invalid transition.' }); }
  }

  return send(response, 404, { error: 'Route not found.' });
}

const server = createServer((request, response) => { handle(request, response).catch((error) => send(response, 500, { error: error instanceof Error ? error.message : 'Internal server error.' })); });
server.listen(port, () => console.log(`Dot Tech API listening on http://localhost:${port}`));
