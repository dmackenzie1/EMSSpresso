const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

async function json<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${path}`, init);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  metrics: () => json('/metrics'),
  charts: () => json('/charts'),
  alerts: () => json('/alerts'),
  settings: () => json('/settings'),
  pricing: () => json('/pricing'),
  testimonials: () => json('/testimonials'),
  events: () => json('/events'),
  liveStats: (offset = 0, limit = 120) => json(`/live-stats?offset=${offset}&limit=${limit}`),
  panic: () => json('/action/panic', { method: 'POST' }),
  espresso: () => json('/action/espresso', { method: 'POST' })
};
