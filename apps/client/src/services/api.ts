import type {
  AlertItem,
  ChartResponse,
  EspressoResponse,
  LiveStatsResponse,
  MetricResponse,
  PanicResponse,
  PricingTier,
  Testimonial
} from '../types';

const DEFAULT_API =
  typeof window !== 'undefined' && window.location.port === '5173' ? 'http://localhost:4000/api' : '/api';

const API = import.meta.env.VITE_API_BASE_URL || DEFAULT_API;

async function json<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, init);

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export const api = {
  metrics: (): Promise<MetricResponse> => json('/metrics'),
  charts: (): Promise<ChartResponse> => json('/charts'),
  alerts: (): Promise<AlertItem[]> => json('/alerts'),
  settings: (): Promise<Record<string, unknown>> => json('/settings'),
  pricing: (): Promise<PricingTier[]> => json('/pricing'),
  testimonials: (): Promise<Testimonial[]> => json('/testimonials'),
  events: (): Promise<Record<string, unknown>[]> => json('/events'),
  liveStats: (offset = 0, limit = 20): Promise<LiveStatsResponse> => {
    const query = new URLSearchParams({ offset: String(offset), limit: String(limit) });
    return json(`/live-stats?${query.toString()}`);
  },
  panic: (): Promise<PanicResponse> => json('/action/panic', { method: 'POST' }),
  espresso: (): Promise<EspressoResponse> => json('/action/espresso', { method: 'POST' })
};
