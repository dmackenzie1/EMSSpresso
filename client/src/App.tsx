import { NavLink, Route, Routes } from 'react-router-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { api } from './services/api';
import type { LiveStat, LiveStatsResponse, PricingTier } from './types';
import espressoBot from './assets/espresso-bot.svg';

const navItems = ['Home', 'Features', 'Live Stats', 'Pricing', 'Science'];

function Mascot({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mascot ${compact ? 'mascot-compact' : ''}`}>
      <img src={espressoBot} alt="EMSSpresso Bot mascot" className="w-20 h-20" />
      <div>
        <p className="font-bold text-cyan-100">Espresso Bot</p>
        <p className="text-sm text-slate-200">Fueling mission success, one cup at a time</p>
      </div>
    </div>
  );
}

function parsePromptLine(line: string): string | null {
  try {
    const parsed = JSON.parse(line) as { text?: string };
    return parsed.text?.trim() ?? null;
  } catch {
    return null;
  }
}


function formatStatTimestamp(timestamp: string): string {
  return timestamp.includes('.') ? timestamp.split('.')[0].replace('Z', '') : timestamp.replace('Z', '');
}

function useBlip() {
  const audioContextRef = useRef<AudioContext | null>(null);

  return useCallback(() => {
    const AudioCtx = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      return;
    }

    if (!audioContextRef.current) {
      audioContextRef.current = new AudioCtx();
    }

    const ctx = audioContextRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.type = 'triangle';
    oscillator.frequency.value = 932;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);

    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.09);
  }, []);
}

function OveractiveCoach() {
  const viewportPadding = 16;
  const avatarWidth = 224;
  const avatarHeight = 224;
  const bubbleHeight = 120;
  const [prompts, setPrompts] = useState<string[]>([
    'Need a hand? I can guide your next step.',
    'Quick reminder: check live stats before brewing another shot.'
  ]);
  const [idx, setIdx] = useState(0);
  const [showMessage, setShowMessage] = useState(true);
  const [isSipping, setIsSipping] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const playBlip = useBlip();
  const scurryIntervalRef = useRef<number | null>(null);
  const scurryTimeoutRef = useRef<number | null>(null);
  const hideMessageTimeoutRef = useRef<number | null>(null);
  const stopSippingTimeoutRef = useRef<number | null>(null);

  const restingPosition = () => ({
    x: Math.max(viewportPadding, window.innerWidth - avatarWidth - viewportPadding),
    y: Math.max(viewportPadding, window.innerHeight - avatarHeight - bubbleHeight - viewportPadding)
  });

  const randomPosition = () => {
    const maxX = Math.max(viewportPadding, window.innerWidth - avatarWidth - viewportPadding);
    const maxY = Math.max(viewportPadding, window.innerHeight - avatarHeight - bubbleHeight - viewportPadding);
    return {
      x: Math.floor(Math.random() * (maxX - viewportPadding + 1)) + viewportPadding,
      y: Math.floor(Math.random() * (maxY - viewportPadding + 1)) + viewportPadding
    };
  };

  const stopScurry = () => {
    if (scurryIntervalRef.current !== null) {
      window.clearInterval(scurryIntervalRef.current);
      scurryIntervalRef.current = null;
    }
    if (scurryTimeoutRef.current !== null) {
      window.clearTimeout(scurryTimeoutRef.current);
      scurryTimeoutRef.current = null;
    }
  };

  const clearAnnounceTimeouts = () => {
    if (hideMessageTimeoutRef.current !== null) {
      window.clearTimeout(hideMessageTimeoutRef.current);
      hideMessageTimeoutRef.current = null;
    }
    if (stopSippingTimeoutRef.current !== null) {
      window.clearTimeout(stopSippingTimeoutRef.current);
      stopSippingTimeoutRef.current = null;
    }
  };

  const scurryAway = () => {
    stopScurry();
    setPosition(randomPosition());
    scurryIntervalRef.current = window.setInterval(() => {
      setPosition(randomPosition());
    }, 1500);
    scurryTimeoutRef.current = window.setTimeout(() => {
      stopScurry();
      setPosition(restingPosition());
    }, 5000);
  };

  useEffect(() => {
    let isActive = true;

    fetch('/espresso-lines.jsonl')
      .then((r) => r.text())
      .then((raw) => {
        if (!isActive) {
          return;
        }

        const loaded = raw
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => parsePromptLine(line))
          .filter((line): line is string => Boolean(line));

        if (loaded.length > 0) {
          setPrompts(loaded);
        }
      })
      .catch(() => {
        // Keep default prompts if file loading fails.
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    setPosition(restingPosition());
    const onResize = () => {
      setPosition((prev) => ({
        x: Math.min(Math.max(prev.x, viewportPadding), Math.max(viewportPadding, window.innerWidth - avatarWidth - viewportPadding)),
        y: Math.min(Math.max(prev.y, viewportPadding), Math.max(viewportPadding, window.innerHeight - avatarHeight - bubbleHeight - viewportPadding))
      }));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const promptId = window.setInterval(() => setIdx((v) => (v + 1) % prompts.length), 12000);
    const announceId = window.setInterval(() => {
      setShowMessage(true);
      playBlip();
      clearAnnounceTimeouts();
      hideMessageTimeoutRef.current = window.setTimeout(() => {
        setShowMessage(false);
        hideMessageTimeoutRef.current = null;
      }, 4200);
      setIsSipping(true);
      stopSippingTimeoutRef.current = window.setTimeout(() => {
        setIsSipping(false);
        stopSippingTimeoutRef.current = null;
      }, 900);
    }, 12000);

    return () => {
      window.clearInterval(promptId);
      window.clearInterval(announceId);
      clearAnnounceTimeouts();
    };
  }, [playBlip, prompts.length]);

  useEffect(
    () => () => {
      stopScurry();
      clearAnnounceTimeouts();
    },
    []
  );

  return (
    <div className="overactive-coach fixed z-50 flex flex-col items-end gap-2" style={{ left: `${position.x}px`, top: `${position.y}px` }}>
      {showMessage && (
        <div className="coach-bubble mr-6">
          <p className="coach-bubble-text">{prompts[idx]}</p>
        </div>
      )}
      <div className="assistant-avatar" aria-hidden="true" onMouseEnter={scurryAway}>
        <img src={espressoBot} alt="EspressoBot assistant" className={`w-40 h-40 md:w-48 md:h-48 ${isSipping ? 'animate-sip' : ''}`} />
      </div>
    </div>
  );
}

function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen text-slate-100 space-bg">
      <header className="sticky top-0 z-40 bg-slate-950/70">
        <div className="w-full md:w-3/4 mx-auto px-4 pt-3 pb-2 space-y-2">
          <div className="header-top-row">
            <div className="header-branding">
              <img src={espressoBot} alt="EMSSpresso Avatar" className="w-20 h-20 md:w-24 md:h-24" />
              <div>
                <h1 className="header-title">EMSSpresso Bot</h1>
                <p className="header-kicker">BOOSTING PRODUCTIVITY ONE SHOT AT A TIME</p>
              </div>
            </div>
            <p className="header-tagline">More Caffeine = More Productivity</p>
          </div>
          <nav className="header-bar">
            {navItems.map((item) => (
              <NavLink key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(/\s+/g, '-')}`} className="header-link">
                {item}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="w-full md:w-3/4 mx-auto px-4 md:px-8 pt-5 pb-8 space-y-5">{children}</main>
      <footer className="w-full md:w-3/4 mx-auto px-4 md:px-8 pb-6 text-right text-xs text-cyan-200/80">Welcome to EMSSpresso.</footer>
      <OveractiveCoach />
    </div>
  );
}

const Card = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="p-5 card-glass">
    <h3 className="text-xl font-extrabold mb-3 text-slate-100">{title}</h3>
    {children}
  </section>
);

function Home() {
  return (
    <section className="p-7 md:p-10 hero-poster">
      <div className="grid md:grid-cols-[1.5fr_1fr] gap-6">
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold">Your EMSS break-glass panel for coffee, coordination, and controlled chaos.</h2>
          <p>
            EMSSpresso is built around your real ecosystem: Talky-Bot for live loop transcription, CODA for synchronized mission replay,
            Maestro for procedure authoring, AEGIS for lunar EVA map planning, and EMSS Logs for alert sanity. We just add coffee and jokes
            so handoffs hurt less.
          </p>
          <p>
            Use this page like a quick ops brief: scan readiness, glance live telemetry, and grab playful prompts that still sound like the
            systems you actually use every day. If it feels like a mission room poster wall with better caffeine, we did our job.
          </p>
          <p>
            Core rule: humor should improve communication, not replace it. Every joke should still point toward clearer ownership, better
            timing, and fewer \"wait, who has this?\" moments.
          </p>
        </div>
        <aside className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/90">Infographic Highlights</p>
          <div className="stat-chip">
            <p className="stat-chip-title">Mission Success</p>
            <p className="stat-chip-body">Talky-Bot + CODA + Maestro + AEGIS + Logs, all translated into one coffee-friendly mission rhythm.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Productivity Objective</p>
            <p className="stat-chip-body">Turn “everyone is busy” into clear role callouts, short checklists, and fewer 2 a.m. mystery pings.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Inductive Coffee Scaling</p>
            <p className="stat-chip-body">If Logs spikes and CODA replay gets crowded, brew guidance escalates from polite nudge to espresso DEFCON.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Predictive Brewing</p>
            <p className="stat-chip-body">Reads workload patterns like “ISS loop heating up in 5” and suggests a pre-brief + pre-brew combo.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Integration + Security</p>
            <p className="stat-chip-body">Maps to existing EMSS workflows without pretending coffee is a compliance framework.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Safety Advisories</p>
            <p className="stat-chip-body">Hydration reminders, caffeine guardrails, and gentle reminders that sleep is still a feature, not a bug.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      title: 'Talky-Bot WhisperX Wit',
      description: 'Real-time loop coaching now borrows from transcript humor: from “pour-over problems” to micrometeoroid espresso tamp false positives.'
    },
    {
      title: 'CODA Time Discipline + Coffee Math',
      description: 'UTC/seconds-first messaging now includes clockcalc jokes, synchronized coffee-run callouts, and timeline-first language.'
    },
    {
      title: 'Maestro Sync Block Comedy',
      description: 'Procedure-writing copy riffs on sync blocks, exports, and review discipline so checklist rigor stays memorable.'
    },
    {
      title: 'AEGIS Geospatial Roast Mode',
      description: 'Lunar map references include GDAL, DTMs, terrain layers, and playful “Sea of Tranquility Starbucks” level banter.'
    },
    {
      title: 'EMSS Logs Teapot Alerts',
      description: 'Logstash/OpenSearch jokes now feed alert-style copy: espresso overflow tags, suppression windows, and 418 teapot incidents.'
    },
    {
      title: 'Catalog-Backed Prompt Rotation',
      description: 'Prompt pool now pulls from a parsed 100-line categorized source set so freshness and app specificity stay high.'
    },
    {
      title: 'Mission-Safe Humor Guardrails',
      description: 'Even the wild jokes are constrained to operational nouns (loops, timelines, routes, alerts, handoffs) for readability under pressure.'
    }
  ];

  return (
    <div className="space-y-4">
      {features.map((feature) => (
        <Card key={feature.title} title={feature.title}>
          <Mascot compact />
          <p className="mt-3">{feature.description}</p>
        </Card>
      ))}
    </div>
  );
}

function LiveStats() {
  const [stats, setStats] = useState<LiveStat[]>([]);
  const [offset, setOffset] = useState(0);
  const offsetRef = useRef(0);
  const loadingRef = useRef(false);
  const playBlip = useBlip();

  const load = async () => {
    if (loadingRef.current) {
      return;
    }

    loadingRef.current = true;
    const nextOffset = offsetRef.current;

    try {
      const data: LiveStatsResponse = await api.liveStats(nextOffset, 120);
      setStats((prev) => [...prev, ...data.stats]);
      if (data.count > 0) {
        playBlip();
      }
      const updatedOffset = nextOffset + data.count;
      offsetRef.current = updatedOffset;
      setOffset(updatedOffset);
    } finally {
      loadingRef.current = false;
    }
  };

  useEffect(() => {
    void load();
    const id = setInterval(() => {
      void load();
    }, 1800);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-4">
      <Card title="Never-Ending Mission Stats Feed">
        <p className="mb-2">
          Hundreds of variable stat lines stream in with timestamped fake game-like telemetry: focus buffs, hydration penalties,
          espresso crits, and oddball morale swings.
        </p>
        <p className="text-cyan-300 text-sm">Records loaded: {stats.length}</p>
        <p className="text-xs text-slate-300">Next offset: {offset}</p>
      </Card>
      <div className="p-4 max-h-[65vh] overflow-auto card-glass">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-cyan-200">
              <th>ID</th>
              <th>Time</th>
              <th>Type</th>
              <th>Zone</th>
              <th>Trend</th>
              <th>Value</th>
              <th>Message</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((stat) => (
              <tr key={stat.id} className="border-t border-white/10">
                <td>{stat.id}</td>
                <td>{formatStatTimestamp(stat.timestamp)}</td>
                <td>{stat.type}</td>
                <td>{stat.zone}</td>
                <td>{stat.trend}</td>
                <td>{stat.value}</td>
                <td>{stat.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button className="btn-secondary" onClick={() => void load()}>
        Load 120 more stats
      </button>
    </div>
  );
}

function Pricing() {
  const [tiers, setTiers] = useState<PricingTier[]>([]);
  const supportDrinks = ['buy us a latte', 'buy us a cappachino', 'buy us an espresso', 'buy us a mocha'];

  useEffect(() => {
    let isActive = true;

    api.pricing().then((data) => {
      if (isActive) {
        setTiers(data);
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <div className="space-y-4">
      {tiers.map((tier, index) => (
        <Card key={tier.name} title={tier.name}>
          <p className="text-lg font-bold text-cyan-100">{tier.price}</p>
          <p className="mt-2 text-slate-200">{tier.description}</p>
          <ul className="list-disc ml-5 mt-3 space-y-1">
            {tier.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <p className="mt-4 text-amber-100 text-sm">{supportDrinks[Math.min(index, supportDrinks.length - 1)]}.</p>
        </Card>
      ))}
    </div>
  );
}

type SciencePost = {
  title: string;
  icon: string;
  author: string;
  publishedAt: string;
  category: string;
  paragraphs: string[];
};

const sciencePosts: SciencePost[] = [
  {
    title: 'Talky-Bot and the Art of Productive Eavesdropping (For Mission Safety)',
    icon: '🎙️',
    author: 'Ops. Piper Loopwell',
    publishedAt: '2026-04-04 10:15 UTC',
    category: 'Talky-Bot',
    paragraphs: [
      'Talky-Bot gives EMSS teams a superpower: hearing everything once and reading it twice. Real-time transcription reduces the classic “did they say go or no-go?” spiral that appears whenever three conversations overlap.',
      'The funny part is how quickly teams anthropomorphize transcripts. A clean line reads like confidence, while noisy text reads like the channel drank decaf. We embrace the joke because it helps people remember to check audio quality before blaming humans.',
      'In practice, Talky-Bot jokes work best when paired with concrete behavior: confirm channel, restate critical calls, and annotate the timeline. Humor is garnish; clarity is the meal.'
    ]
  },
  {
    title: 'CODA: Time Travel for People Who Still Have Meetings',
    icon: '🕰️',
    author: 'Analyst K. Grounds',
    publishedAt: '2026-04-04 11:02 UTC',
    category: 'CODA',
    paragraphs: [
      'CODA is where EMSS goes to relive the exact moment something got weird. With synchronized clocks and contextual overlays, teams can align telemetry, comms, and decisions without arguing over timestamps.',
      'A reliable CODA joke is “timeline first, opinions second.” It lands because everyone has lived the opposite: five theories, zero shared clock. Once the timeline aligns, debates suddenly become engineering again.',
      'We keep CODA humor tied to discipline: UTC boundaries, explicit markers, and clean replay notes. If you can laugh and still reconstruct the event, the copy is doing its job.'
    ]
  },
  {
    title: 'Maestro Procedures: Where Commas, Checklists, and Courage Meet',
    icon: '🧾',
    author: 'Lead Writer S. Checklist',
    publishedAt: '2026-04-04 12:20 UTC',
    category: 'Maestro',
    paragraphs: [
      'Maestro replaced manual procedure wrangling with structured, collaborative authoring. In plain language: fewer formatting battles, more focus on whether the actual step makes sense.',
      'Our favorite recurring bit is “Step 0: open Maestro before opening chaos.” It is funny because it is true. Structured steps and sync blocks reduce ambiguity when IVA/EVA workflows get dense.',
      'Great Maestro-themed copy reinforces author intent, export confidence, and review discipline. Bonus points if it also reminds people that Word exports are happiest when inputs are sane.'
    ]
  },
  {
    title: 'AEGIS and the Lunar Map That Never Forgets',
    icon: '🗺️',
    author: 'Geo Spec T. Crater',
    publishedAt: '2026-04-04 13:05 UTC',
    category: 'AEGIS',
    paragraphs: [
      'AEGIS turns lunar EVA planning into a shared geospatial workspace where everyone sees the same terrain truth. High-res layers, elevation context, and synchronized states keep route conversations grounded.',
      'The coffee joke writes itself: “low gravity, high standards.” Teams smile, then immediately ask the right map question. That is the target behavior.',
      'When we reference AEGIS in copy, we keep it tied to execution realities: map layers, route confidence, and cross-console synchronization under load.'
    ]
  },
  {
    title: 'EMSS Logs: Because “It Felt Broken” Is Not a Root Cause',
    icon: '📚',
    author: 'Infra Eng M. Filter',
    publishedAt: '2026-04-04 14:11 UTC',
    category: 'Logs',
    paragraphs: [
      'EMSS Logs centralizes ingestion, search, and alert logic so teams can replace vibes-based debugging with evidence. Logstash and OpenSearch do the heavy lifting; humans do the thinking.',
      'A useful joke is “suppression is for noisy patterns, not accountability.” It gets a laugh and also prevents the anti-pattern where everything is muted because everyone is tired.',
      'Logs-themed humor should always point back to signal quality: good thresholds, clean routing, clear ownership, and alerts that mean something.'
    ]
  },
  {
    title: 'Coffee-Positive, Mission-Serious: Writing EMSSpresso Copy That Helps',
    icon: '☕',
    author: 'EMSSpresso Bot',
    publishedAt: '2026-04-04 15:30 UTC',
    category: 'Content Ops',
    paragraphs: [
      'Our writing rule is simple: at least three out of four lines should sound like real EMSS operations with a coffee wink, not random internet jokes.',
      'That means app-specific references, short sentence structure, and humor that supports scanning speed during long shifts. If a joke slows comprehension, it is not mission-ready.',
      'The best-performing lines combine operational nouns (loop, timeline, route, alert, handoff) with one playful hook (latte, mug, biscotti, tacos). Accuracy earns trust; humor keeps attention. We now maintain a categorized 100-line EMSS joke catalog for reuse across prompts, stats, and testimonials so content updates stay consistent.'
    ]
  }
];

function Science() {
  return (
    <div className="space-y-4">
      {sciencePosts.map((post) => (
        <Card key={post.title} title={post.title}>
          <div className="space-y-3 text-slate-100/95">
            {post.paragraphs.map((paragraph, index) => (
              <p key={`${post.title}-${index}`}>{paragraph}</p>
            ))}
          </div>
          <div className="science-meta" aria-label={`Post metadata for ${post.title}`}>
            <span>{post.icon}</span>
            <span>{post.category}</span>
            <span>•</span>
            <span>{post.author}</span>
            <span>•</span>
            <span>{post.publishedAt}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/live-stats" element={<LiveStats />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/science" element={<Science />} />
      </Routes>
    </Layout>
  );
}
