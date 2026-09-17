import assert from 'node:assert/strict';

const baseUrl = process.env.API_TEST_URL ?? 'http://localhost:4010';

async function request(path: string, init?: RequestInit) {
  const response = await fetch(`${baseUrl}${path}`, init);
  let body: unknown = null;
  try { body = await response.json(); } catch { /* keep non-JSON failures visible through status */ }
  return { response, body };
}

async function main() {
  const health = await request('/health');
  assert.equal(health.response.status, 200, 'health endpoint should be available');
  assert.equal((health.body as { status: string }).status, 'ok');
  assert.equal(health.response.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(health.response.headers.get('x-frame-options'), 'DENY');
  assert.ok(health.response.headers.get('x-request-id'), 'responses should expose a request id');

  const invalidIntake = await request('/v1/enquiries', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'Incomplete' }) });
  assert.equal(invalidIntake.response.status, 400, 'incomplete enquiry should be rejected');

  const oversizedIntake = await request('/v1/enquiries', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: 'A'.repeat(161), email: 'test@example.com', serviceInterest: 'Interior Design', message: 'Test' }) });
  assert.equal(oversizedIntake.response.status, 400, 'oversized intake fields should be rejected');

  const invalidEvent = await request('/v1/analytics/events', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({}) });
  assert.equal(invalidEvent.response.status, 400, 'analytics event requires a name');

  const invalidAnalyticsDays = await request('/v1/analytics?days=0');
  assert.equal(invalidAnalyticsDays.response.status, 401, 'analytics should authenticate before processing parameters');

  const malformedJson = await request('/v1/enquiries', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{' });
  assert.equal(malformedJson.response.status, 400, 'malformed JSON should be rejected');

  const protectedReads = await Promise.all([
    request('/v1/leads'),
    request('/v1/content'),
    request('/v1/enquiries'),
    request('/v1/consultations'),
    request('/v1/users'),
    request('/v1/projects'),
    request('/v1/notifications'),
    request('/v1/analytics'),
    request('/v1/audit'),
  ]);
  for (const result of protectedReads) assert.equal(result.response.status, 401, 'protected read should require a session');

  const protectedMutation = await request('/v1/workflows/lead/transition', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: 'test', from: 'NEW', to: 'ASSIGNED' }) });
  assert.equal(protectedMutation.response.status, 401, 'workflow mutation should require a session');

  const protectedAdminMutation = await request('/v1/settings', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ updates: {} }) });
  assert.equal(protectedAdminMutation.response.status, 401, 'settings mutation should require a session');

  console.log(`API contract checks passed against ${baseUrl}`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
