import express from 'express';
import cors from 'cors';
import { alerts, charts, dashboardEvents, metrics, pricing, settings, testimonials } from './data.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const statTypes = ['Focus', 'Caffeine', 'Readiness', 'Alert Pressure', 'Queue Health', 'Roast Escalation'];
const zones = ['Orbital Desk', 'Ticket Bay', 'Ops North', 'Mission Loop 7', 'Night Watch', 'Hydration Deck'];

function buildRandomStat(index) {
  const type = statTypes[index % statTypes.length];
  const zone = zones[index % zones.length];
  const value = Math.floor(Math.random() * 900) + 100;
  const trend = ['up', 'down', 'stable'][Math.floor(Math.random() * 3)];
  return {
    id: `STAT-${Date.now()}-${index}`,
    type,
    zone,
    trend,
    value,
    message: `${type} in ${zone} currently at ${value}. Brew response ${trend}.`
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
  const limit = Math.min(Number(req.query.limit || 120), 500);
  const offset = Number(req.query.offset || 0);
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
