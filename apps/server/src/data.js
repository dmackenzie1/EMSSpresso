export const metrics = {
  focusIndex: 87,
  productivityScore: 142,
  readinessScore: 91,
  caffeineLoad: 76,
  alertVolume: 14,
  activeOperators: 12,
  pendingBrews: 5
};

export const charts = {
  productivityVsCaffeine: [
    { caffeine: 40, productivity: 62 },
    { caffeine: 80, productivity: 75 },
    { caffeine: 120, productivity: 88 },
    { caffeine: 160, productivity: 105 },
    { caffeine: 200, productivity: 121 },
    { caffeine: 240, productivity: 142 }
  ],
  alertLoad: [18, 12, 14, 9, 22, 30, 16, 11],
  roastEscalation: [
    { roast: 'Light', value: 16 },
    { roast: 'Medium', value: 27 },
    { roast: 'Dark', value: 34 },
    { roast: 'Critical Midnight Roast', value: 23 }
  ],
  focusTrend: [68, 72, 74, 77, 83, 86, 87],
  throughput: [4, 8, 7, 9, 11, 12, 10],
  readinessTimeline: [71, 79, 76, 84, 89, 91]
};

export const alerts = [
  { id: 1, severity: 'high', message: 'EMSS Logs Grok parser encountered tag [ESPRESSO_OVERFLOW] in synthetic telemetry.' },
  { id: 2, severity: 'medium', message: 'CODA clocksync confirms timeline drift resolved and coffee break excuses revoked.' },
  { id: 3, severity: 'critical', message: 'Breakroom coffee pot empty: alerting policy escalated to CRITICAL teapot protocol.' }
];

export const dashboardEvents = [
  { time: '08:10', event: 'Talky-Bot processed 10 utterances/sec and still asked for a pour-over.' },
  { time: '08:23', event: 'AEGIS 500-user load test completed; dashboard observer requested IV cold brew.' },
  { time: '08:44', event: 'Maestro sync block conflict resolved after hallway coffee diplomacy.' },
  { time: '09:05', event: 'EMSS Logs suppression window muted post-3PM crash noise successfully.' },
  { time: '09:14', event: 'CODA timeline alignment synced perfectly with the 10:15 team coffee run.' }
];

export const pricing = [
  {
    name: 'Ground Support',
    price: '$49/mo',
    description: 'For small EMSS crews that want Talky-Bot/CODA flavored prompts and lightweight productivity nudges.',
    features: ['Talky-Bot + CODA prompt pack', 'Basic focus index', 'Up to 50 monthly dispatches']
  },
  {
    name: 'Flight Ready',
    price: '$149/mo',
    description: 'For mixed console teams coordinating Maestro procedures, CODA timelines, and recurring shift handoffs.',
    features: ['Severity-based brew levels', 'Predictive brewing analytics', 'Up to 500 monthly dispatches']
  },
  {
    name: 'Critical Ops',
    price: '$399/mo',
    description: 'For high-tempo mission rooms that need AEGIS/Logs-themed callouts and fast escalation language.',
    features: ['Alert storm response mode', 'EMSS Logs-inspired noise suppression cues', 'Unlimited dispatches']
  },
  {
    name: 'Deep Space Enterprise',
    price: 'Contact Galactic Sales',
    description: 'For enterprise-scale EMSS operations that want custom app-specific humor sets and workflow mapping.',
    features: ['Multi-loop espresso coordination', 'Custom Talky-Bot/CODA/Maestro/AEGIS packs', 'Dedicated Caffeine Success Architect']
  }
];

export const testimonials = [
  {
    name: 'R. Vega',
    role: 'EMSS Integration Lead',
    quote: 'Talky-Bot humor finally made transcript hygiene memorable; people now restate critical calls without being reminded.'
  },
  {
    name: 'A. Chen',
    role: 'Flight Loop Coordinator',
    quote: 'The teapot and espresso-overflow alerts are jokes, but they trained us to respect suppression rules and signal quality.'
  },
  {
    name: 'K. Morales',
    role: 'EVA Planning Analyst',
    quote: 'Maestro sync-block and AEGIS route jokes made our planning reviews faster because everyone instantly gets the context.'
  }
];

export const settings = {
  maxCaffeineLevel: 280,
  roastPreference: 'Adaptive',
  alertSensitivity: 72,
  automation: true,
  cooldown: 18,
  shiftProfile: 'Night Watch',
  sleepProtection: true,
  weekendMode: false,
  voiceTrigger: true,
  hydrationReminders: true
};
