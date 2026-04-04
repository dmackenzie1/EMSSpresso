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
  { id: 1, severity: 'high', message: 'Alert storm detected in Ticket Constellation Alpha.' },
  { id: 2, severity: 'medium', message: 'Operator focus drift approaching threshold on Loop 2.' },
  { id: 3, severity: 'critical', message: 'Espresso queue latency exceeded mission SLA by 42 seconds.' }
];

export const dashboardEvents = [
  { time: '08:10', event: 'Shift sync complete. Beverage readiness layer online.' },
  { time: '08:23', event: 'Adaptive caffeine scaling increased cap by 12mg.' },
  { time: '08:44', event: 'Incident-driven roast selection switched to Dark+' },
  { time: '09:05', event: 'Real-time espresso escalation triggered for Operator Nova.' },
  { time: '09:14', event: 'Readiness optimization score crossed green zone.' }
];

export const pricing = [
  {
    name: 'Ground Support',
    price: '$49/mo',
    description: 'Built for small teams that need dependable espresso dispatch basics during everyday ops.',
    features: ['2 brew lanes', 'Basic focus index', 'Up to 50 monthly dispatches']
  },
  {
    name: 'Flight Ready',
    price: '$149/mo',
    description: 'For teams managing rotating incident load with predictive brewing and stronger automation.',
    features: ['Severity-based brew levels', 'Predictive brewing analytics', 'Up to 500 dispatches']
  },
  {
    name: 'Critical Ops',
    price: '$399/mo',
    description: 'For high-alert environments that need burst handling and advanced escalation control.',
    features: ['Alert storm response mode', 'Maximum caffeine expansion program', 'Unlimited dispatches']
  },
  {
    name: 'Deep Space Enterprise',
    price: 'Contact Galactic Sales',
    description: 'For multi-team command environments requiring custom routing, controls, and support.',
    features: ['Multi-loop espresso coordination', 'Quantum roast failover', 'Dedicated Caffeine Success Architect']
  }
];

export const testimonials = [
  {
    name: 'R. Vega',
    role: 'Mission Support Lead',
    quote: 'We converted coffee from a break-room liability into a managed infrastructure service.'
  },
  {
    name: 'A. Chen',
    role: 'Incident Commander',
    quote: 'The “I Need Espresso” button reduced escalation panic by a measurable and frankly emotional margin.'
  },
  {
    name: 'K. Morales',
    role: 'Operations Analyst',
    quote: 'Focus index calibration gave us confidence during sustained alert windows and snack shortages.'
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
