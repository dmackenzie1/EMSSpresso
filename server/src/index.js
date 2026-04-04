import express from 'express';
import cors from 'cors';
import { alerts, charts, dashboardEvents, metrics, pricing, settings, testimonials } from './data.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const statTypes = [
  'Focus',
  'Caffeine',
  'Readiness',
  'Alert Pressure',
  'Queue Health',
  'Roast Escalation',
  'Hydration Debt',
  'Morale',
  'Dexterity',
  'Latency Shield'
];

const zones = [
  'Orbital Desk',
  'Ticket Bay',
  'Ops North',
  'Mission Loop 7',
  'Night Watch',
  'Hydration Deck',
  'Ground Relay',
  'Pager Balcony'
];

const statEffects = [
  'Happiness value up +2',
  'Productivity +0.2',
  'Dexterity +1',
  'Dexterity -1',
  'Focus shield refreshed',
  'Jitter risk +3',
  'Hydration debt reduced',
  'Morale criticality lowered',
  'Queue pressure softened',
  'Escalation cooldown shortened',
  'Composure meter stabilized',
  'Badge reaction time improved'
];

const statOpeners = [
  'Mission relay confirms',
  'Telemetry pulse reports',
  'Auto-roaster predicts',
  'Shift tracker marks',
  'Caffeine arbiter observes',
  'Bot chatter indicates',
  'Control room log notes',
  'Operator HUD flags'
];

const statClosers = [
  'Recommend one measured sip.',
  'Maintain current brew plan.',
  'Prepare contingency beans.',
  'Escalate only if trend persists.',
  'Hydration check advised.',
  'Team composure remains acceptable.',
  'Queue still within playful limits.',
  'No heroic over-caffeination required.'
];

function parseIntegerQuery(value, fallback) {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function pick(list, seed) {
  return list[seed % list.length];
}

function buildRandomStat(index) {
  const type = pick(statTypes, index);
  const zone = pick(zones, index * 3 + 1);
  const value = Math.floor(Math.random() * 900) + 100;
  const trend = ['up', 'down', 'stable'][Math.floor(Math.random() * 3)];
  const effect = pick(statEffects, index * 5 + 2);
  const opener = pick(statOpeners, index * 7 + 3);
  const closer = pick(statClosers, index * 11 + 4);
  const timestamp = new Date().toISOString().slice(0, 19);

  return {
    id: `STAT-${Date.now()}-${index}`,
    timestamp,
    type,
    zone,
    trend,
    value,
    message: `${opener} ${type} in ${zone}: ${value} (${trend}). ${effect}. ${closer}`
  };
}

app.get('/api/health', (_, res) => res.json({ ok: true, service: 'EMSSpressoBot API' }));
app.get('/api/metrics', (_, res) => res.json(metrics));
app.get('/api/charts', (_, res) => res.json(charts));
app.get('/api/alerts', (_, res) => res.json(alerts));
app.get('/api/settings', (_, res) => res.json(settings));
app.get('/api/pricing', (_, res) => res.json(pricing));
app.get('/api/testimonials', (_, res) => res.json(testimonials));
app.get('/api/events', (_, res) => res.json(dashboardEvents));

app.get('/api/live-stats', (req, res) => {
  const limit = clamp(parseIntegerQuery(req.query.limit, 120), 1, 500);
  const offset = Math.max(0, parseIntegerQuery(req.query.offset, 0));
  const stats = Array.from({ length: limit }, (_, i) => buildRandomStat(offset + i));

  res.json({ offset, count: stats.length, stats });
});

app.post('/api/action/panic', (_, res) => {
  res.json({
    title: 'Command Center Diagnostic',
    recommendation: 'Deploy double-shot critical roast to Operators 2, 4, and 7 immediately.',
    status: 'Espresso response pipeline armed. Focus index stabilization in progress.',
    estimatedStabilization: '2m 40s'
  });
});

app.post('/api/action/espresso', (_, res) => {
  const bump = Math.floor(Math.random() * 8) + 5;
  res.json({
    dispatchId: `ESP-${Date.now().toString().slice(-6)}`,
    status: 'Brewing and routing',
    caffeineIncrease: bump,
    focusIncrease: Math.floor(bump / 2),
    message: 'Puff puff... coffee is almost ready. Emergency espresso dispatched.'
  });
});

app.listen(port, () => {
  console.log(`EMSSpressoBot API running on ${port}`);
});
