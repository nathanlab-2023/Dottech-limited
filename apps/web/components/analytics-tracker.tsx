'use client';

import { useEffect } from 'react';

const SESSION_KEY = 'dottech_analytics_session';
const ATTRIBUTION_KEY = 'dottech_attribution';
const ATTRIBUTION_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'] as const;

type Attribution = {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
  landingPage: string;
  referrer?: string;
};

function getSessionKey() {
  try {
    const existing = window.localStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const generated = crypto.randomUUID();
    window.localStorage.setItem(SESSION_KEY, generated);
    return generated;
  } catch {
    return undefined;
  }
}

function getAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const stored = (() => {
    try {
      return JSON.parse(window.localStorage.getItem(ATTRIBUTION_KEY) ?? 'null') as Attribution | null;
    } catch {
      return null;
    }
  })();

  const current: Attribution = {
    source: params.get('utm_source')?.trim() || stored?.source,
    medium: params.get('utm_medium')?.trim() || stored?.medium,
    campaign: params.get('utm_campaign')?.trim() || stored?.campaign,
    content: params.get('utm_content')?.trim() || stored?.content,
    term: params.get('utm_term')?.trim() || stored?.term,
    landingPage: stored?.landingPage || `${window.location.pathname}${window.location.search}`,
    referrer: stored?.referrer || document.referrer || undefined,
  };

  if (params.get('utm_source') || params.get('utm_medium') || params.get('utm_campaign')) {
    try {
      window.localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(current));
    } catch {
      // Analytics must never block the visitor experience.
    }
  }
  return current;
}

export function AnalyticsTracker() {
  useEffect(() => {
    const attribution = getAttribution();
    const path = window.location.pathname;
    const segments = path.split('/').filter(Boolean);
    const metadata = {
      ...attribution,
      serviceSlug: segments[0] === 'services' ? segments[1] : undefined,
      industrySlug: segments[0] === 'industries' ? segments[1] : undefined,
    };

    void fetch('/api/analytics/events', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        name: 'page_view',
        path,
        source: attribution.source || attribution.medium || 'direct',
        sessionKey: getSessionKey(),
        metadata,
      }),
      keepalive: true,
    }).catch(() => undefined);
  }, []);

  return null;
}
