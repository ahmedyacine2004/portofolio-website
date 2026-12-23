'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useReportWebVitals } from 'next/web-vitals';

import { env } from '@/lib/env';
import { logger } from '@/lib/logger';

const SESSION_KEY = 'portfolio-analytics-session';
const TRACKING_ENDPOINT = `${env.apiUrl}/dashboard/track`;

type TelemetryEvent =
  | {
      eventType: 'page_view';
      page: string;
      referrer: string;
      sessionId: string;
    }
  | {
      eventType: 'web_vital';
      page: string;
      sessionId: string;
      metricName: string;
      metricValue: number;
      metricRating: string;
      navigationType: string;
    };

type ReportWebVitalsCallback = Parameters<typeof useReportWebVitals>[0];
type WebVitalMetric = Parameters<ReportWebVitalsCallback>[0];

function getSessionId(): string {
  const existing = window.sessionStorage.getItem(SESSION_KEY);
  if (existing) return existing;

  const sessionId =
    typeof window.crypto.randomUUID === 'function'
      ? window.crypto.randomUUID()
      : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (character) => {
          const random = Math.floor(Math.random() * 16);
          const value = character === 'x' ? random : (random & 0x3) | 0x8;
          return value.toString(16);
        });

  window.sessionStorage.setItem(SESSION_KEY, sessionId);
  return sessionId;
}

function sendTelemetry(event: TelemetryEvent): void {
  if (process.env.NODE_ENV !== 'production') return;
  if (window.location.pathname === '/dashboard') return;

  void fetch(TRACKING_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(event),
    keepalive: true,
    credentials: 'omit',
  }).catch((error: unknown) => {
    logger.warn('Portfolio telemetry could not be sent', error);
  });
}

function reportWebVital(metric: WebVitalMetric): void {
  if (typeof window === 'undefined') return;

  sendTelemetry({
    eventType: 'web_vital',
    page: window.location.pathname,
    sessionId: getSessionId(),
    metricName: metric.name,
    metricValue: metric.value,
    metricRating: metric.rating,
    navigationType: metric.navigationType,
  });
}

export function PortfolioTelemetry() {
  const pathname = usePathname();

  useReportWebVitals(reportWebVital);

  useEffect(() => {
    if (pathname === '/dashboard') return;

    sendTelemetry({
      eventType: 'page_view',
      page: pathname,
      referrer: document.referrer,
      sessionId: getSessionId(),
    });
  }, [pathname]);

  return null;
}
