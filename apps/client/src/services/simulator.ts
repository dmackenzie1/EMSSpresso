// apps/client/src/services/simulator.ts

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

function pick<T>(list: T[], seed: number): T {
  return list[Math.abs(seed) % list.length];
}

function buildFakeName(index: number) {
  const first = pick(firstNames, index * 17 + 3);
  const last = pick(lastNames, index * 31 + 11);
  return `${first} ${last}`;
}

function getDeltaForPattern(index: number, pattern: number) {
  const positive = [4, 5, 6, 7, 8, 9];
  const negative = [-9, -8, -7, -6, -5, -4];

  if (pattern === 1 || pattern === 5 || pattern === 7) {
    return pick(negative, index + 17);
  }

  return pick(positive, index + 9);
}

function buildMessage(name: string, index: number, type: string, zone: string, delta: number, pattern: number) {
  const deltaText = `${delta > 0 ? '+' : ''}${delta}%`;

  if (pattern === 0) {
    return `${name} just had a ${pick(caffeineItems, index + 2)}, boosted ${type.toLowerCase()} ${deltaText} in ${zone}.`;
  }
  if (pattern === 1) {
    return `${name} just finished a ${pick(caffeineItems, index + 5)} and now needs coffee; ${type.toLowerCase()} is ${deltaText} while ${pick(helpingSystems, index + 9)} monitors ${zone}.`;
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
    return `${name} reported being out of coffee in ${zone}; ${pick(helpingSystems, index + 4)} now tracks ${type.toLowerCase()} at ${deltaText}.`;
  }
  if (pattern === 6) {
    const tickets = Math.abs((index * 11) % 18) + 1;
    return `${name} closed ${tickets} queue tickets during ${pick(caffeineItems, index + 6)} cycle. ${type} trend: ${deltaText}.`;
  }

  return `${name} logged a ${pick(caffeineItems, index + 8)} break and flagged ${pick(blockers, index + 3)} risk in ${zone}; ${type} ${deltaText}.`;
}

export function buildRandomStat(index: number) {
  const pattern = index % 8;
  const type = pick(statTypes, index * 5 + 1);
  const zone = pick(zones, index * 7 + 2);
  const delta = getDeltaForPattern(index, pattern);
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
    message: buildMessage(name, index, type, zone, delta, pattern)
  };
}

export function simulateLiveStats(offset: number, limit: number) {
  const stats = Array.from({ length: limit }, (_, i) => buildRandomStat(offset + i));
  return { offset, count: stats.length, stats };
}

export function simulatePanic() {
  return {
    title: 'Command Center Diagnostic',
    recommendation: 'Deploy double-shot critical roast to Operators 2, 4, and 7 immediately.',
    status: 'Espresso response pipeline armed. Focus index stabilization in progress.',
    estimatedStabilization: '2m 40s'
  };
}

export function simulateEspresso() {
  const bump = Math.floor(Math.random() * 8) + 5;
  return {
    dispatchId: `ESP-${Date.now().toString().slice(-6)}`,
    status: 'Brewing and routing',
    caffeineIncrease: bump,
    focusIncrease: Math.floor(bump / 2),
    message: 'Puff puff... coffee is almost ready. Emergency espresso dispatched.'
  };
}
