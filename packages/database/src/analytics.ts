import { getDatabase } from './index';
import { Prisma } from '@prisma/client';

export async function recordAnalyticsEvent(input: {
  name: string;
  path?: string;
  source?: string;
  sessionKey?: string;
  metadata?: Record<string, unknown>;
}) {
  const database = getDatabase();
  return database.analyticsEvent.create({
    data: {
      name: input.name.trim(),
      path: input.path?.trim(),
      source: input.source?.trim(),
      sessionKey: input.sessionKey,
      metadata: input.metadata as Prisma.InputJsonValue | undefined,
    },
  });
}

export async function getAnalyticsSummary({ since }: { since: Date }) {
  const database = getDatabase();

  const [
    events,
    leads,
    enquiries,
    consultations,
    content,
    notifications,
    leadAttribution,
    enquiryAttribution,
    consultationAttribution,
  ] = await Promise.all([
    database.analyticsEvent.findMany({
      where: { occurredAt: { gte: since } },
      select: { name: true, path: true, source: true },
    }),
    database.lead.count({ where: { createdAt: { gte: since } } }),
    database.enquiry.count({ where: { createdAt: { gte: since } } }),
    database.consultation.count({ where: { createdAt: { gte: since } } }),
    database.content.groupBy({ by: ['status'], _count: { _all: true } }),
    database.notification.groupBy({ by: ['status'], _count: { _all: true } }),
    database.lead.findMany({
      where: { createdAt: { gte: since } },
      select: {
        source: true,
        medium: true,
        campaign: true,
        serviceInterest: true,
      },
    }),
    database.enquiry.findMany({
      where: { createdAt: { gte: since } },
      select: {
        source: true,
        medium: true,
        campaign: true,
        serviceInterest: true,
      },
    }),
    database.consultation.findMany({
      where: { createdAt: { gte: since } },
      select: { source: true, medium: true, campaign: true },
    }),
  ]);

  const byName = Object.entries(
    events.reduce<Record<string, number>>((counts, event) => {
      counts[event.name] = (counts[event.name] ?? 0) + 1;
      return counts;
    }, {}),
  )
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const byPath = Object.entries(
    events.reduce<Record<string, number>>((counts, event) => {
      if (event.path) counts[event.path] = (counts[event.path] ?? 0) + 1;
      return counts;
    }, {}),
  )
    .map(([path, count]) => ({ path, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const acquisition = [
    ...leadAttribution,
    ...enquiryAttribution,
    ...consultationAttribution,
  ];

  const bySource = Object.entries(
    acquisition.reduce<Record<string, number>>((counts, item) => {
      const source = item.source?.trim() || 'direct';
      counts[source] = (counts[source] ?? 0) + 1;
      return counts;
    }, {}),
  )
    .map(([source, count]) => ({ source, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const byCampaign = Object.entries(
    acquisition.reduce<Record<string, number>>((counts, item) => {
      if (item.campaign?.trim()) {
        const campaign = item.campaign.trim();
        counts[campaign] = (counts[campaign] ?? 0) + 1;
      }
      return counts;
    }, {}),
  )
    .map(([campaign, count]) => ({ campaign, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const byService = Object.entries(
    [...leadAttribution, ...enquiryAttribution].reduce<Record<string, number>>(
      (counts, item) => {
        const service = item.serviceInterest.trim();
        if (service) counts[service] = (counts[service] ?? 0) + 1;
        return counts;
      },
      {},
    ),
  )
    .map(([service, count]) => ({ service, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return {
    periodStart: since,
    totals: { events: events.length, leads, enquiries, consultations },
    byName,
    byPath,
    bySource,
    byCampaign,
    byService,
    content,
    notifications,
  };
}
