import { getDatabase } from './index';

export type AdminSettingValue = string | number | boolean;

export type AdminSetting = {
  key: string;
  value: AdminSettingValue;
  category: string;
  description?: string | null;
  updatedAt: Date;
  updatedById?: string | null;
};

const defaults: Array<{ key: string; value: AdminSettingValue; category: string; description: string }> = [
  { key: 'general.organization_name', value: 'Dot Tech Limited', category: 'general', description: 'Organization name displayed by the administration workspace.' },
  { key: 'general.website', value: 'https://dottechlimited.com', category: 'general', description: 'Primary public website.' },
  { key: 'general.timezone', value: 'Africa/Nairobi', category: 'general', description: 'Default workspace timezone.' },
  { key: 'general.currency', value: 'KES', category: 'general', description: 'Default workspace currency.' },
  { key: 'security.require_confirmation', value: true, category: 'security', description: 'Require confirmation before destructive administrative actions.' },
  { key: 'security.audit_sensitive_changes', value: true, category: 'security', description: 'Record security-sensitive administrative changes in audit history.' },
  { key: 'notifications.dashboard_failures', value: true, category: 'notifications', description: 'Show notification failures in operational dashboards.' },
  { key: 'notifications.allow_retry', value: true, category: 'notifications', description: 'Allow administrators to retry failed notifications.' },
  { key: 'notifications.audit_delivery_attempts', value: true, category: 'notifications', description: 'Record notification delivery attempts in audit history.' },
  { key: 'workflow.default_lead_queue', value: 'Commercial', category: 'workflow', description: 'Default queue for new commercial leads.' },
  { key: 'workflow.content_review_sla_hours', value: 48, category: 'workflow', description: 'Default content review SLA in hours.' },
  { key: 'workflow.highlight_unassigned', value: true, category: 'workflow', description: 'Highlight unassigned operational records.' },
  { key: 'workflow.highlight_overdue', value: true, category: 'workflow', description: 'Highlight overdue workflow items.' },
];

function isSupportedValue(value: unknown): value is AdminSettingValue {
  return typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean';
}

export async function listAdminSettings(category?: string) {
  const database = getDatabase();
  await database.$transaction(async (transaction) => {
    for (const item of defaults) {
      await transaction.systemSetting.upsert({
        where: { key: item.key },
        update: {},
        create: item,
      });
    }
  });
  const items = await database.systemSetting.findMany({
    where: category ? { category } : undefined,
    orderBy: [{ category: 'asc' }, { key: 'asc' }],
  });
  return items.map((item) => ({ ...item, value: item.value as AdminSettingValue }));
}

export async function updateAdminSettings({ updates, actorId }: { updates: Record<string, unknown>; actorId: string }) {
  const database = getDatabase();
  const allowed = new Map(defaults.map((item) => [item.key, item]));
  const entries = Object.entries(updates);
  if (!entries.length) throw new Error('At least one setting is required.');

  return database.$transaction(async (transaction) => {
    const changed: AdminSetting[] = [];
    for (const [key, value] of entries) {
      const definition = allowed.get(key);
      if (!definition) throw new Error(`Unknown setting: ${key}`);
      if (!isSupportedValue(value)) throw new Error(`Invalid value for setting: ${key}`);
      if (typeof definition.value !== typeof value) throw new Error(`Invalid type for setting: ${key}`);

      const current = await transaction.systemSetting.findUnique({ where: { key } });
      const saved = await transaction.systemSetting.upsert({
        where: { key },
        update: { value, updatedById: actorId },
        create: { key, value, category: definition.category, description: definition.description, updatedById: actorId },
      });
      changed.push({ ...saved, value: saved.value as AdminSettingValue });
      if (JSON.stringify(current?.value ?? null) !== JSON.stringify(value)) {
        await transaction.auditLog.create({
          data: {
            actorId,
            action: 'SETTING_UPDATED',
            targetType: 'SystemSetting',
            targetId: saved.id,
            outcome: 'SUCCESS',
            metadata: { key, previousValue: current?.value ?? null, value },
          },
        });
      }
    }
    return changed;
  });
}
