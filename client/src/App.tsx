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
          <h2 className="text-3xl font-extrabold">Your calm command center for coffee-powered operations.</h2>
          <p>
            EMSSpresso gives teams a shared mission rhythm when incidents stack up: what to brew, when to escalate, and how to keep
            humans focused without burning them out. The mission stays simple: fuel mission success, one cup at a time.
          </p>
          <p>
            This front page is your quick launch brief. Review current readiness, choose your caffeine strategy, and keep one eye on
            live operational telemetry while Espresso Bot handles dispatch chatter and safety advisories.
          </p>
          <p>
            We designed the experience to feel like a poster wall in a mission room: clear objectives, visible numbers, and enough
            levity to keep people energized during long shifts.
          </p>
        </div>
        <aside className="space-y-3">
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/90">Infographic Highlights</p>
          <div className="stat-chip">
            <p className="stat-chip-title">Mission Success</p>
            <p className="stat-chip-body">Fueling mission success, one cup at a time with visible, role-aware guidance.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Productivity Objective</p>
            <p className="stat-chip-body">Convert alert fatigue into actionable coffee-and-focus playbooks for on-console teams.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Inductive Coffee Scaling</p>
            <p className="stat-chip-body">Escalates from light roast nudges to triple-shot response as workload trends intensify.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Predictive Brewing</p>
            <p className="stat-chip-body">Pre-brew recommendations arrive ahead of known high-load windows.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Integration + Security</p>
            <p className="stat-chip-body">Built for runbooks, handoffs, and security-based controls across Ground/Flight/Critical Ops.</p>
          </div>
          <div className="stat-chip">
            <p className="stat-chip-title">Safety Advisories</p>
            <p className="stat-chip-body">Advisories protect shift health while still letting teams raise max caffeine levels when justified.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      title: 'Adaptive Caffeine Scaling',
      description: 'Continuously tunes brew intensity to match incident load, queue pressure, and current operator stamina.'
    },
    {
      title: 'Severity-Based Brew Levels',
      description: 'Maps INFO/WARN/ERROR/CRITICAL to pre-agreed drink profiles so escalation decisions are instant and repeatable.'
    },
    {
      title: 'Inductive Coffee Scaling',
      description: 'Learns from repeated shift patterns to suggest the next-best caffeine level before teams ask for it.'
    },
    {
      title: 'Predictive Brewing',
      description: 'Forecasts demand spikes by reading trend lines before pages arrive, reducing scramble during shift surges.'
    },
    {
      title: 'Operator Focus Index',
      description: 'Shows where concentration is climbing, dipping, or holding steady across active seats and rotations.'
    },
    {
      title: 'Roast Escalation Mapping',
      description: 'Connects response playbooks to roast intensity so teams can communicate status in one shared language.'
    },
    {
      title: 'Safety Advisories',
      description: 'Publishes guardrails on max caffeine per role and shift so higher throughput never bypasses fatigue safeguards.'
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
    title: 'Designing Calm Incident Rituals with Coffee as a Coordination Tool',
    icon: '🛰️',
    author: 'Cmdr. Nova Kettler',
    publishedAt: '2026-03-28 07:45 UTC',
    category: 'Crew Operations',
    paragraphs: [
      'When teams are under pressure, rituals beat improvisation. A simple coffee ritual gives everyone a shared checkpoint before the next decision cycle. The value is not caffeine alone; it is synchronization. People pause, scan the board, and re-enter the flow with common context.',
      'The first pattern we observed is that brewing decisions can function like status lights. A light roast often means watch mode, a double espresso can imply active mitigation, and a triple shot can represent full escalation. This reduces the burden of translating urgency every few minutes in chat.',
      'The second pattern is psychological. Operators report higher confidence when tools show explicit readiness language instead of vague positivity. Terms like buffer, drift, stability, and recovery window feel operational, not motivational, and help people choose better next steps.',
      'A third pattern appears during handoffs. Incoming staff can absorb the shift story faster when they can see both numerical metrics and a short narrative summary. Numbers indicate direction while the summary explains why those numbers changed.',
      'For EMSSpresso we treat coffee as one of several levers, alongside focus pacing, hydration prompts, and queue visibility. The strongest results come when all levers are visible in one interface and teams rehearse their meaning before real incidents.',
      'The practical takeaway is small: make rituals explicit, make language shared, and keep feedback loops short. Even playful systems can support serious work if they are designed to reduce ambiguity at the exact moment attention is scarce.',
      'We now recommend beginning each shift with a ninety-second “brew briefing” where responders call out one likely risk and one fallback. That tiny habit consistently improved handoff quality in our internal drills.'
    ]
  },
  {
    title: 'Why Fake Game Stats Can Improve Real Operational Communication',
    icon: '📡',
    author: 'Lt. Mira Foamwell',
    publishedAt: '2026-03-30 21:10 UTC',
    category: 'Signal Design',
    paragraphs: [
      'Classic dashboards often fail because they are technically correct but emotionally flat. During long pages, people stop noticing static numbers. Game-like stats can reintroduce salience when used carefully and labeled clearly as simulation-style indicators.',
      'A message such as “Dexterity +1 after precision espresso” is playful, but it also reminds the team that precision tasks are starting. Another line like “Hydration debt increased” nudges behavior without sounding punitive. The tone can be light while the intent remains practical.',
      'Variation is essential. If every line repeats a template, users ignore the panel within minutes. That is why the feed should generate hundreds of combinations across type, trend, zone, and effect. Novelty keeps peripheral awareness alive.',
      'We also avoid replacing core telemetry with novelty. Real metrics like alert volume, queue depth, and response latency remain primary. Game-flavored lines sit beside those metrics to provide context, mood, and memory anchors for what happened during each interval.',
      'In post-incident review, teams often remember colorful stat lines better than raw chart points. Those remembered lines can improve recall of timeline events, which leads to stronger retrospective notes and cleaner action items.',
      'Used responsibly, fictionalized overlays become communication scaffolding. They should never obscure risk, but they can make repetitive high-pressure work easier to parse and discuss in real time.',
      'One caution is novelty inflation: if every line escalates tone, teams become desensitized. We counter this by mixing calm baseline messages with occasional high-energy callouts tied to objective conditions.'
    ]
  },
  {
    title: 'From Espresso Dispatch to Team Throughput: Building a Practical Feedback Loop',
    icon: '☄️',
    author: 'Eng. Orion Pressley',
    publishedAt: '2026-03-31 13:05 UTC',
    category: 'Performance Systems',
    paragraphs: [
      'Throughput improves when interventions are timed, measured, and reviewed. In our model, every espresso dispatch is treated as a small operational experiment: what was the workload, what intervention was chosen, and what changed over the next cycle?',
      'This approach discourages magical thinking. If dispatches rise but readiness drops, we do not celebrate activity; we examine fit. Maybe the issue was context switching, maybe staffing, maybe unclear ownership. Coffee is one signal, not the solution by itself.',
      'We pair these checks with focus trend markers. A stable trend after a heavy alert period can be a success even if raw productivity is modest. Sustained steadiness usually predicts better outcomes later in the shift than short bursts followed by fatigue.',
      'Another important element is narrative capture. A one-line note explaining why a brew decision happened is often enough. Over time these notes create a decision library that new team members can learn from quickly.',
      'Automation helps, but only if controls are transparent. Teams should always see which rule triggered a recommendation and how to override it. Hidden logic creates distrust, while explicit rules invite healthy refinement.',
      'The long-term goal is not maximum caffeine; it is reliable recovery under pressure. A good feedback loop makes that goal visible and measurable so teams can improve deliberately instead of reacting randomly.',
      'We also found value in a weekly “false positive roast review,” where teams inspect recommendations that looked plausible but were ultimately unnecessary. Those reviews sharpen threshold tuning quickly.'
    ]
  },
  {
    title: 'Integration Notes: Making EMSSpresso Play Nicely with Existing Toolchains',
    icon: '🧭',
    author: 'Spec. Lyra Beanford',
    publishedAt: '2026-04-01 18:22 UTC',
    category: 'Integrations',
    paragraphs: [
      'Integration succeeds when the product respects existing habits. Most teams already have ticket systems, paging flows, and shift checklists. EMSSpresso should complement those systems, not force a migration of core operations.',
      'A practical integration pattern is to mirror status language. If your incident tool says investigating, mitigating, and monitoring, your coffee workflow can map to those same stages. Shared vocabulary reduces confusion during rapid updates.',
      'Notification discipline matters too. A coffee assistant that pages too often becomes noise. We recommend routing advisory prompts to passive channels and reserving interruptive alerts for clearly defined thresholds.',
      'Data ownership should remain clear. Core incident records belong to the incident platform, while EMSSpresso stores lightweight context and recommendation traces. This keeps compliance boundaries simple and avoids duplicated truth sources.',
      'Teams also benefit from periodic configuration reviews. Shift patterns change, staffing changes, and seasonality changes demand assumptions. Monthly calibration keeps recommendation quality aligned with current reality.',
      'Finally, treat rollout as an operational change, not a UI launch. Train on meanings, rehearse playbooks, and review outcomes. Integration is complete only when the team can explain both what the system does and why it is trustworthy.'
    ]
  },
  {
    title: 'Brew Queue Telemetry: A Small Signal That Prevents Big Delays',
    icon: '🛸',
    author: 'Dr. Pax Grindwell',
    publishedAt: '2026-04-02 09:12 UTC',
    category: 'Telemetry',
    paragraphs: [
      'Most teams track high-level throughput but overlook queue age distribution. A queue can look healthy overall while one segment quietly stalls. We use brew queue telemetry to make those stalled segments obvious before they become incidents.',
      'The method is intentionally simple: display oldest-item age, median age, and a short text interpretation. Team leads can then decide whether to rebalance ownership or defer low-priority tasks.',
      'We pair the numbers with small contextual hints such as “watching,” “heating,” and “overflow risk.” Those words are easier to scan than long labels and reduce hesitation during triage.',
      'As with every metric, false certainty is a risk. Queue telemetry does not explain root cause by itself, but it highlights where to inspect first. That makes investigations faster and less argumentative.',
      'After introducing this panel, crews reported fewer surprise pileups near shift end. The gain came less from automation and more from shared visibility into queue drift while there was still time to act.'
    ]
  },
  {
    title: 'Category Playbooks: Why Naming Your Brew Modes Improves Team Memory',
    icon: '🌙',
    author: 'Capt. Juno Velasca',
    publishedAt: '2026-04-03 15:48 UTC',
    category: 'Training',
    paragraphs: [
      'Playbooks are remembered when they are concrete. Instead of abstract severity labels, we tested named brew modes tied to expected behavior, communication rhythm, and escalation timing.',
      'For example, “Night Orbit” mode means lower message frequency, strict handoff notes, and proactive hydration prompts. “Solar Flare” mode means tighter checkpoints and shorter response loops.',
      'The categories sound playful, but the definitions are precise and rehearsed. That combination helps teams remember what to do without searching long documents mid-incident.',
      'Over several retrospectives, named categories increased consistency across new and veteran operators. People referenced the same terms and corrected drift earlier.',
      'If you adopt this approach, document each mode in one screen with clear entry and exit criteria. Clear thresholds keep category systems practical rather than theatrical.'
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
