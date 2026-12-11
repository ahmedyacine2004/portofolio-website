'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import {
  getDashboardAnalytics,
  getDashboardHealth,
  getDashboardRequests,
  getDashboardSessions,
  getDashboardSummary,
  getDashboardVisitors,
} from '@/services/dashboard.service';
import type { DashboardData } from '@/types/dashboard.types';

// ─── Hook ────────────────────────────────────────────────────────────────────

interface UseDashboardReturn {
  data: DashboardData;
  isLoading: boolean;
  isRefreshing: boolean;
  hasError: boolean;
  isLiveFeed: boolean;
  lastUpdated: Date | null;
  refresh: () => void;
}

export function useDashboard(): UseDashboardReturn {
  const [data, setData] = useState<DashboardData>({
    summary: null,
    health: null,
    analytics: null,
    visitors: [],
    requests: [],
    sessions: null,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLiveFeed, setIsLiveFeed] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const healthIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const telemetryIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchAll = useCallback(async (silent = false) => {
    if (!silent) setIsLoading(true);
    else setIsRefreshing(true);

    try {
      const [summary, health, analytics, visitors, requests, sessions] = await Promise.all([
        getDashboardSummary(),
        getDashboardHealth(),
        getDashboardAnalytics(),
        getDashboardVisitors(50),
        getDashboardRequests(100),
        getDashboardSessions(),
      ]);

      setData({
        summary,
        health,
        analytics,
        visitors,
        requests,
        sessions,
      });
      setHasError(false);
      setIsLiveFeed(true);
      setLastUpdated(new Date());
    } catch {
      setHasError(true);
      setIsLiveFeed(false);
      if (!silent) {
        setData({
          summary: null,
          health: null,
          analytics: null,
          visitors: [],
          requests: [],
          sessions: null,
        });
        setHasError(true);
        setIsLiveFeed(false);
        setLastUpdated(new Date());
      }
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  const fetchHealth = useCallback(async () => {
    try {
      const health = await getDashboardHealth();
      setData((prev) => ({ ...prev, health }));
    } catch {
      setHasError(true);
      setIsLiveFeed(false);
    }
  }, []);

  const fetchTelemetry = useCallback(async () => {
    try {
      const [analytics, visitors, requests, sessions] = await Promise.all([
        getDashboardAnalytics(),
        getDashboardVisitors(50),
        getDashboardRequests(100),
        getDashboardSessions(),
      ]);
      setData((prev) => ({ ...prev, analytics, visitors, requests, sessions }));
      setLastUpdated(new Date());
    } catch {
      setHasError(true);
      setIsLiveFeed(false);
    }
  }, []);

  useEffect(() => {
    const initialFetch = setTimeout(() => {
      void fetchAll(false);
    }, 0);

    healthIntervalRef.current = setInterval(() => {
      void fetchHealth();
    }, 30_000);

    // Refresh telemetry (visitors, requests, sessions) every 15s
    telemetryIntervalRef.current = setInterval(() => {
      void fetchTelemetry();
    }, 15_000);

    return () => {
      clearTimeout(initialFetch);
      if (healthIntervalRef.current) clearInterval(healthIntervalRef.current);
      if (telemetryIntervalRef.current) clearInterval(telemetryIntervalRef.current);
    };
  }, [fetchAll, fetchHealth, fetchTelemetry]);

  const refresh = useCallback(() => {
    void fetchAll(true);
  }, [fetchAll]);

  return {
    data,
    isLoading,
    isRefreshing,
    hasError,
    isLiveFeed,
    lastUpdated,
    refresh,
  };
}
