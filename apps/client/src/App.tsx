import { NavLink, Route, Routes } from 'react-router-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { api } from './services/api';
import type { LiveStat, LiveStatsResponse, PricingTier } from './types';
import espressoBot from './assets/espresso-bot.svg';

const navItems = ['Home', 'Live Stats', 'Pricing', 'Science', 'Wrappers'];

type WrappedSite = {
  slug: string;
  name: string;
  url: string;
  mission: string;
  espressoMode: string;
};

const wrappedSites: WrappedSite[] = [
  {
    slug: 'logs-opensearch',
    name: 'EMSS Logging / OpenSearch Utils',
    url: 'https://emss-logging.fit.nasa.gov/opensearch-utils/',
    mission: 'Search logs faster and keep signal above console-noise.',
    espressoMode: 'CRITICAL Roast Indexing'
  },
  {
    slug: 'talkybot-artemis',
    name: 'TalkyBot • Artemis Mission',
    url: 'https://talkybot.fit.nasa.gov/mission/artemis',
    mission: 'Track Artemis loop clarity while coffee remains mission-safe.',
    espressoMode: 'Lunar Latte Relay'
  },
  {
    slug: 'talkybot-iss',
    name: 'TalkyBot • ISS Mission',
    url: 'https://talkybot.fit.nasa.gov/mission/iss',
    mission: 'Keep ISS transcripts readable during high-chatter windows.',
    espressoMode: 'Orbiting Espresso Loop'
  },
  {
    slug: 'coda',
    name: 'CODA Timeline View',
    url: 'https://coda.fit.nasa.gov/view/?s=3',
    mission: 'Replay timeline context before debates become mythology.',
    espressoMode: 'ClockSync Cappuccino'
  },
  {
    slug: 'eegitlab-emss',
    name: 'EEGitLab EMSS Group',
    url: 'https://eegitlab.fit.nasa.gov/emss/',
    mission: 'Ship cleaner merge requests with fewer 2 a.m. surprises.',
    espressoMode: 'Merge-Request Macchiato'
  },
  {
    slug: 'emss-wiki',
    name: 'EMSS Wiki (JSC)',
    url: 'https://wiki.jsc.nasa.gov/fod/index.php/EMSS',
    mission: 'Give on-console context a single, searchable source.',
    espressoMode: 'Documentation Dark Roast'
  }
];

const coreFeatures = [
  {
    title: 'Talky-Bot Loop Clarity',
    summary: 'Real-time transcription that keeps voice loops searchable while still sounding human.',
    objective: 'Auto-tag handoff phrases and cut missed calls.'
  },
  {
    title: 'CODA Timeline Discipline',
    summary: 'Synchronized replay language that makes debates evidence-first.',
    objective: 'Keep every console in the same second before analysis.'
  },
  {
    title: 'Maestro Procedure Confidence',
    summary: 'Structured authoring copy that reinforces clean execution habits.',
    objective: 'Turn procedures into clear verb/owner/completion checklists.'
  },
  {
    title: 'AEGIS Route Readiness',
    summary: 'Lunar terrain callouts tuned for EVA planning and console coordination.',
    objective: 'Keep route/hazard notes consistent across the team.'
  },
  {
    title: 'EMSS Logs Signal Quality',
    summary: 'Alert humor that still nudges threshold hygiene and ownership.',
    objective: 'Separate noisy bursts from true critical signals quickly.'
  },
  {
    title: 'Handoff Roast Radar',
    summary: 'Catches vague “someone should...” language before it escapes into shift handoffs.',
    objective: 'Rewrite fuzzy ownership into named actions before logs get dramatic.'
  },
  {
    title: 'Snack Diplomacy Scheduler',
    summary: 'Pairs long review windows with snack + brew reminders so patience stays online.',
    objective: 'Lower hallway negotiation latency during multi-console crunch hours.'
  },
  {
    title: 'Teapot 418 Early Warning',
    summary: 'Flags coffee-machine risk patterns before they become CRITICAL cultural incidents.',
    objective: 'Escalate from “huh, weird noise” to “backup brew engaged” in one scan.'
  },
  {
    title: 'Checklist Comedy Assist',
    summary: 'Injects short mission-safe jokes beside dense steps to improve recall under stress.',
    objective: 'Keep procedure focus high at 02:17 without turning the page into stand-up.'
  },
  {
    title: 'Brew Queue Harmonizer',
    summary: 'Smooths espresso demand spikes so teams avoid line-based morale collapse.',
    objective: 'Coordinate order timing with peak alert windows and protect flow state.'
  }
];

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
    y: Math.max(viewportPadding, window.innerHeight - avatarHeight - viewportPadding)
  });

  const randomPosition = () => {
    const maxX = Math.max(viewportPadding, window.innerWidth - avatarWidth - viewportPadding);
    const maxY = Math.max(viewportPadding, window.innerHeight - avatarHeight - viewportPadding);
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
        y: Math.min(Math.max(prev.y, viewportPadding), Math.max(viewportPadding, window.innerHeight - avatarHeight - viewportPadding))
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
    <div className="overactive-coach fixed z-50" style={{ left: `${position.x}px`, top: `${position.y}px` }}>
      {showMessage && (
        <div className="coach-bubble coach-bubble-floating">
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

const Card = ({ title, children }: { title: string; children?: ReactNode }) => (
  <section className="p-5 card-glass">
    <h3 className="text-xl font-extrabold mb-3 text-slate-100">{title}</h3>
    {children}
  </section>
);

function Home() {
  const [bannerStats, setBannerStats] = useState<LiveStat[]>([]);

  useEffect(() => {
    let isActive = true;

    api
      .liveStats(0, 2)
      .then((data) => {
        if (isActive) {
          setBannerStats(data.stats);
        }
      })
      .catch(() => {
        // Keep fallback banner copy if live stats fetch fails.
      });

    return () => {
      isActive = false;
    };
  }, []);

  const marqueeText =
    bannerStats.length > 0
      ? bannerStats
          .map((stat) => `${formatStatTimestamp(stat.timestamp)} • ${stat.message}`)
          .join('   ✦   ')
      : 'LIVE ADMISSION FEED • Syncing mission caffeine telemetry • Stand by for fresh console updates';
  const ecosystemVariants = [
    'EMSSpresso sits inside your real stack: Talky-Bot, CODA, Maestro, AEGIS, and EMSS Logs—with caffeine as coordination glue.',
    'Think of this as a mission-room mood board: same EMSS tools, faster handoffs, fewer “who owns this?” moments, and better coffee timing.',
    'We are not replacing ops discipline; we are making it more readable. Humor rides shotgun while procedures still drive.'
  ];

  const highlights = [
    {
      title: 'Mission Success',
      body: 'Talky-Bot + CODA + Maestro + AEGIS + Logs translated into one coffee-friendly operating tempo.'
    },
    {
      title: 'Productivity Objective',
      body: 'Convert “everyone is busy” into clear role calls, short checklists, and fewer 2 a.m. mystery pings.'
    },
    {
      title: 'Inductive Coffee Scaling',
      body: 'When Logs spike and CODA replay gets crowded, brew guidance escalates from polite nudge to espresso DEFCON.'
    },
    {
      title: 'Predictive Brewing',
      body: 'Reads upcoming workload patterns like “ISS loop heating in 5” and suggests pre-brief + pre-brew combos.'
    },
    {
      title: 'Integration + Security',
      body: 'Slots into existing EMSS workflows without pretending caffeine is a compliance framework.'
    },
    {
      title: 'Safety Advisories',
      body: 'Hydration reminders, caffeine guardrails, and occasional “sleep is still a feature” reality checks.'
    }
  ];

  return (
    <section className="p-7 md:p-10 hero-poster">
      <div className="space-y-7">
        <div className="live-banner-marquee" aria-live="polite" role="status">
          <p className="live-banner-marquee-track" aria-label="Live stats ticker">
            <span>{marqueeText}</span>
            <span aria-hidden="true">{marqueeText}</span>
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold">Your EMSS break-glass panel for coffee, coordination, and controlled chaos.</h2>
          <p>
            EMSSpresso turns operational friction into something teams can scan in one pass: timing cues, ownership clarity, and a little
            caffeine-powered comic relief when shifts get weird.
          </p>
          <p>
            The goal is simple: keep mission language serious, keep humans engaged, and make every joke reinforce action instead of noise.
          </p>
        </div>
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/90">Ecosystem copy variants</p>
          {ecosystemVariants.map((variant) => (
            <p key={variant} className="variant-line">
              {variant}
            </p>
          ))}
        </div>
        <div className="highlight-mosaic">
          {highlights.map((highlight, index) => (
            <div key={highlight.title} className={`stat-chip stat-chip-mosaic chip-lane-${index % 3}`}>
              <p className="stat-chip-title">{highlight.title}</p>
              <p className="stat-chip-body">{highlight.body}</p>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <h3 className="text-2xl font-extrabold text-slate-100">Core productivity modules</h3>
          <div className="home-feature-grid">
            {coreFeatures.map((feature, index) => (
              <article key={feature.title} className={`home-feature-card feature-tilt-${(index % 5) + 1}`}>
                <p className="home-feature-title">{feature.title}</p>
                <p className="home-feature-summary">{feature.summary}</p>
                <p className="home-feature-objective">{feature.objective}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LiveStats() {
  const [stats, setStats] = useState<LiveStat[]>([]);
  const offsetRef = useRef(0);
  const loadingRef = useRef(false);
  const feedRef = useRef<HTMLDivElement | null>(null);
  const playBlip = useBlip();

  const load = async () => {
    if (loadingRef.current) {
      return;
    }

    loadingRef.current = true;
    const nextOffset = offsetRef.current;

    try {
      const data: LiveStatsResponse = await api.liveStats(nextOffset, 1);
      setStats((prev) => [...prev, ...data.stats]);
      if (data.count > 0) {
        playBlip();
      }
      const updatedOffset = nextOffset + data.count;
      offsetRef.current = updatedOffset;
    } finally {
      loadingRef.current = false;
    }
  };

  useEffect(() => {
    let isActive = true;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const schedule = () => {
      const delay = 5000 + Math.floor(Math.random() * 5001);
      timeoutId = setTimeout(() => {
        if (!isActive) {
          return;
        }
        void load().finally(() => {
          if (isActive) {
            schedule();
          }
        });
      }, delay);
    };

    const init = async () => {
      if (loadingRef.current) {
        return;
      }

      loadingRef.current = true;
      try {
        const initialData: LiveStatsResponse = await api.liveStats(0, 20);
        if (!isActive) {
          return;
        }
        setStats(initialData.stats);
        offsetRef.current = initialData.offset + initialData.count;
        if (initialData.count > 0) {
          playBlip();
        }
      } finally {
        loadingRef.current = false;
      }

      if (isActive) {
        schedule();
      }
    };

    void init();

    return () => {
      isActive = false;
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [playBlip]);

  useEffect(() => {
    if (!feedRef.current) {
      return;
    }
    feedRef.current.scrollTop = feedRef.current.scrollHeight;
  }, [stats]);

  return (
    <div className="space-y-4">
      <Card title="Live Admission Feed" />
      <div ref={feedRef} className="p-4 max-h-[65vh] overflow-auto card-glass">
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
    </div>
  );
}

function Pricing() {
  const [tiers, setTiers] = useState<PricingTier[]>([]);
  const supportDrinks = ['buy us a latte', 'buy us a cappachino', 'buy us an espresso', 'buy us a mocha'];
  const tierIcons = ['🧰', '🛰️', '📡', '🛡️'];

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
          <p className="text-2xl">{tierIcons[Math.min(index, tierIcons.length - 1)]}</p>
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
  },
  {
    title: 'Artemis II Prep Mode: Coffee for Long-Horizon Focus',
    icon: '🚀',
    author: 'Mission Planner R. Vector',
    publishedAt: '2026-04-04 16:05 UTC',
    category: 'Artemis',
    paragraphs: [
      'As Artemis II planning threads converge, the recurring challenge is not inspiration—it is sustained attention across long, detail-heavy review cycles.',
      'Our running line is “pace your caffeine like you pace your timeline.” It works because teams remember rhythm better than lectures.',
      'For EMSSpresso, Artemis-themed copy means reinforcing steady prep habits: explicit owners, realistic turnaround estimates, and clear off-ramps when load gets too high.'
    ]
  },
  {
    title: 'Johnson Space Center Handoff Etiquette, Now with Better Mugs',
    icon: '🏢',
    author: 'Shift Lead J. Relay',
    publishedAt: '2026-04-04 16:22 UTC',
    category: 'JSC Ops',
    paragraphs: [
      'High-performing handoffs are boring in the best way: predictable format, clear constraints, and no mystery nouns left unresolved.',
      'Humor helps by making checklist language memorable—especially lines that pair operational verbs with tiny coffee metaphors.',
      'When a handoff reads cleanly, the next team inherits momentum instead of archaeology.'
    ]
  },
  {
    title: 'Mission Control Night Shift: Designing for 02:17 Brains',
    icon: '🌙',
    author: 'Ops Systems L. Nightingale',
    publishedAt: '2026-04-04 16:40 UTC',
    category: 'Shift Ops',
    paragraphs: [
      'Night shifts are where cluttered wording becomes expensive. The UI has to be direct, low-friction, and hard to misread.',
      'We treat humor as a pacing tool: short, friendly lines between dense information blocks so eyes do not glaze over.',
      'If someone can scan a card in five seconds and know their next action, that card is mission-ready.'
    ]
  },
  {
    title: 'The Unofficial EMSS Brew Taxonomy',
    icon: '🧪',
    author: 'Content Ops B. Roast',
    publishedAt: '2026-04-04 16:58 UTC',
    category: 'Culture',
    paragraphs: [
      'Every team eventually invents a coffee vocabulary. Ours maps loosely to workload: light roast for monitoring, double shot for anomaly review, tactical cold brew for multi-console coordination.',
      'The joke sticks because it mirrors lived behavior while avoiding fake precision.',
      'We keep taxonomy copy intentionally lightweight so it adds color without masquerading as policy.'
    ]
  },
  {
    title: 'Checklist Comedy: Why Tiny Laughs Improve Recall',
    icon: '🧠',
    author: 'Procedure Analyst M. Recall',
    publishedAt: '2026-04-04 17:14 UTC',
    category: 'Human Factors',
    paragraphs: [
      'People remember unusual phrasing. A subtle joke attached to a critical sequence often improves recall when stress is high.',
      'The constraint: never joke about consequences. Joke about process friction, never about safety outcomes.',
      'That boundary keeps writing useful for both training and live mission support contexts.'
    ]
  },
  {
    title: 'From Reference Wall to Product Copy: How We Keep It Grounded',
    icon: '📌',
    author: 'EMSSpresso Bot',
    publishedAt: '2026-04-04 17:33 UTC',
    category: 'Content Ops',
    paragraphs: [
      'Each refresh starts with reference material: app descriptions, stakeholder chats, and prior branch notes describing what worked.',
      'We then tune wording for scanability, preserving real nouns and realistic workflows before adding a coffee punchline.',
      'That pipeline keeps the product playful without drifting into generic satire.'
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

function Wrappers() {
  const [selectedSlug, setSelectedSlug] = useState(wrappedSites[0]?.slug ?? '');
  const selectedSite = wrappedSites.find((site) => site.slug === selectedSlug) ?? wrappedSites[0];

  return (
    <div className="space-y-4">
      <Card title="EMSSpresso Wrapper Bay">
        <p className="text-slate-100/95">
          Pick a mission tool and load the <span className="font-bold text-amber-200">EMSSpresso-mode wrapper</span>: cleaner chrome, friendly
          callouts, and a caffeinated mascot supervising your tabs like a tiny flight director.
        </p>
        <p className="mt-2 text-xs text-cyan-100/85">
          Note: if a site blocks iframes with security headers, open it in a new tab and we can host a first-party wrapper instead.
        </p>
      </Card>

      <div className="grid gap-3 md:grid-cols-2">
        {wrappedSites.map((site) => (
          <article key={site.slug} className="home-feature-card">
            <p className="home-feature-title">{site.name}</p>
            <p className="home-feature-summary">{site.mission}</p>
            <p className="home-feature-objective">Espresso Mode: {site.espressoMode}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn-primary" onClick={() => setSelectedSlug(site.slug)}>
                Load in wrapper
              </button>
              <a href={site.url} target="_blank" rel="noreferrer" className="btn-secondary">
                Open source link
              </a>
            </div>
          </article>
        ))}
      </div>

      {selectedSite && (
        <Card title={`Live Wrapper: ${selectedSite.name}`}>
          <p className="text-sm text-cyan-100/90">
            Espresso Mode active: <span className="font-bold text-amber-200">{selectedSite.espressoMode}</span>
          </p>
          <div className="mt-3 overflow-hidden rounded-md border border-cyan-100/35 bg-slate-950/70">
            <iframe
              key={selectedSite.slug}
              src={selectedSite.url}
              title={`${selectedSite.name} wrapped by EMSSpresso`}
              className="h-[72vh] w-full bg-white"
            />
          </div>
        </Card>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Home />} />
        <Route path="/live-stats" element={<LiveStats />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/science" element={<Science />} />
        <Route path="/wrappers" element={<Wrappers />} />
      </Routes>
    </Layout>
  );
}
