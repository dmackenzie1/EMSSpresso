import express from 'express';
import cors from 'cors';
import { alerts, charts, dashboardEvents, metrics, pricing, settings, testimonials } from './data.js';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const statTypes = [
  'Productivity',
  'Espresso Shot',
  'Code Throughput',
  'Hydration',
  'Focus',
  'Morale',
  'Alert Triage',
  'Procedure Readiness',
  'Timeline Sync',
  'Coffee Reserves'
];

const zones = [
  'JSC XI Program',
  'JSC XA Office',
  'EMSS Engineering Directorate',
  'Flight Operations Directorate',
  'Mission Control Center',
  'EVA Integration Team',
  'Artemis Simulation Loop',
  'Talky-Bot Console',
  'CODA Timeline Cell',
  'Maestro Procedure Cell',
  'AEGIS Planning Cell',
  'EMSS Logs Console'
];

const firstNames = [
  'David', 'James', 'Jackie', 'Avery', 'Jordan', 'Taylor', 'Morgan', 'Riley', 'Cameron', 'Skyler', 'Alex', 'Reese', 'Parker', 'Casey',
  'Harper', 'Dakota', 'Quinn', 'Emerson', 'Hayden', 'Sawyer', 'Rowan', 'Logan', 'Sydney', 'Peyton', 'Bailey', 'Charlie', 'Finley', 'Ellis',
  'Remy', 'Toby', 'Nico', 'Sasha', 'Ari', 'Milo', 'Keira', 'Rafael', 'Priya', 'Noah', 'Liam', 'Olivia', 'Sophia', 'Mason', 'Lucas',
  'Amelia', 'Mia', 'Ethan', 'Emma', 'Aiden', 'Isabella', 'Elijah', 'Layla', 'Daniel', 'Zoe', 'Henry', 'Leah', 'Julian', 'Nora', 'Leo',
  'Ivy', 'Mateo', 'Nova', 'Asher', 'Willow', 'Ezra', 'Ruby', 'Aria', 'Theodore', 'Hazel', 'Hudson', 'Aurora', 'Grayson', 'Sienna',
  'Adrian', 'Penelope', 'Wyatt', 'Stella', 'Luca', 'Madison', 'Roman', 'Violet', 'Nathan', 'Scarlett'
];

const lastNames = [
  'McKenzie', 'Montalvo', 'Charney', 'Holloway', 'Vega', 'Chen', 'Morales', 'Patterson', 'Nguyen', 'Garcia', 'Lopez', 'Anderson', 'Taylor',
  'Hernandez', 'Martinez', 'Robinson', 'Clark', 'Lewis', 'Walker', 'Hall', 'Allen', 'Wright', 'King', 'Scott', 'Green', 'Baker', 'Adams',
  'Nelson', 'Carter', 'Mitchell', 'Perez', 'Roberts', 'Turner', 'Phillips', 'Campbell', 'Parker', 'Evans', 'Edwards', 'Collins', 'Stewart',
  'Sanchez', 'Morris', 'Rogers', 'Reed', 'Cook', 'Morgan', 'Bell', 'Murphy', 'Bailey', 'Rivera', 'Cooper', 'Richardson', 'Cox', 'Howard',
  'Ward', 'Torres', 'Peterson', 'Gray', 'Ramirez', 'James', 'Watson', 'Brooks', 'Kelly', 'Sanders', 'Price', 'Bennett', 'Wood', 'Barnes',
  'Ross', 'Henderson', 'Coleman', 'Jenkins', 'Perry', 'Powell', 'Long', 'Patterson', 'Hughes', 'Flores', 'Washington', 'Butler', 'Simmons'
];

const donationTargets = ['espresso bot upkeep', 'night-shift bean reserve', 'mission mug replacement pool', 'coffee pod emergency cache'];
const caffeineItems = ['cup of coffee', 'espresso shot', 'cold brew', 'double macchiato', 'latte refill', 'cappuccino'];
const blockers = ['decaf incident', 'empty carafe', 'long standup', 'queue spike', 'unplanned handoff', 'cold coffee'];
const helpingSystems = ['espresso bot', 'Talky-Bot', 'CODA replay', 'Maestro checklist', 'AEGIS route board', 'EMSS Logs alerts'];

const trendVerbs = ['up', 'down', 'stable'];

function parseIntegerQuery(value, fallback) {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function pick(list, seed) {
  return list[Math.abs(seed) % list.length];
}

function buildFakeName(index) {
  const first = pick(firstNames, index * 17 + 3);
  const last = pick(lastNames, index * 31 + 11);
  return `${first} ${last}`;
}

function buildMessage(name, index, type, zone, delta) {
  const pattern = index % 8;
  const deltaText = `${delta > 0 ? '+' : ''}${delta}%`;

  if (pattern === 0) {
    return `${name} got a latte refill and boosted ${type.toLowerCase()} ${deltaText} in ${zone}.`;
  }
  if (pattern === 1) {
    return `${name} needs coffee after a ${pick(blockers, index + 5)}; ${type} is ${deltaText} while ${pick(helpingSystems, index + 9)} monitors ${zone}.`;
  }
  if (pattern === 2) {
    const lines = Math.abs((index * 7) % 40) + 5;
    return `${name} checked in ${lines} lines of code, aided by ${pick(helpingSystems, index + 13)}. ${type} moved ${deltaText}.`;
  }
  if (pattern === 3) {
    const amount = (Math.abs((index * 3) % 12) + 3) * 5;
    return `${name} donated $${amount} to ${pick(donationTargets, index + 7)}; ${type} sentiment now ${deltaText} across ${zone}.`;
  }
  if (pattern === 4) {
    const followers = 200 + ((index * 19) % 1400);
    return `${followers} Espresso Bot followers now deployed throughout ${zone}. ${name} reports ${type.toLowerCase()} ${deltaText}.`;
  }
  if (pattern === 5) {
    return `${name} is having coffee support in ${zone}; ${pick(helpingSystems, index + 4)} predicts ${type.toLowerCase()} ${deltaText} by next handoff.`;
  }
  if (pattern === 6) {
    const tickets = Math.abs((index * 11) % 18) + 1;
    return `${name} closed ${tickets} queue tickets during ${pick(caffeineItems, index + 6)} cycle. ${type} trend: ${deltaText}.`;
  }

  return `${name} just finished a cup of coffee and is out of coffee for ${zone}; ${type} ${deltaText} with ${pick(blockers, index + 3)} risk flagged.`;
}

function buildRandomStat(index) {
  const type = pick(statTypes, index * 5 + 1);
  const zone = pick(zones, index * 7 + 2);
  const pattern = index % 8;
  let delta = Math.abs(((index * 13) % 8) + 2);
  if (pattern === 1 || pattern === 7) {
    delta *= -1;
  }
  const trend = delta > 0 ? trendVerbs[0] : delta < 0 ? trendVerbs[1] : trendVerbs[2];
  const valueBase = 70 + ((index * 9) % 140);
  const value = Math.max(5, valueBase + delta);
  const name = buildFakeName(index);
  const timestamp = new Date().toISOString().slice(0, 19);

  return {
    id: `STAT-${Date.now()}-${index}`,
    timestamp,
    type,
    zone,
    trend,
    value,
    message: buildMessage(name, index, type, zone, delta)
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
  const limit = clamp(parseIntegerQuery(req.query.limit, 20), 1, 500);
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
