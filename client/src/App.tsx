import { NavLink, Route, Routes } from 'react-router-dom';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { api } from './services/api';
import type { ChartResponse, MetricResponse } from './types';
import espressoBot from './assets/espresso-bot.svg';

const navItems = ['Home', 'Features', 'Dashboard', 'Live Stats', 'Settings', 'Pricing', 'FAQ', 'Science', 'Testimonials'];

interface AlertItem {
  id: number;
  severity: string;
  message: string;
}

interface PanicResponse {
  title: string;
  recommendation: string;
  status: string;
  estimatedStabilization: string;
}

interface EspressoResponse {
  dispatchId: string;
  status: string;
  caffeineIncrease: number;
  focusIncrease: number;
  message: string;
}

interface LiveStat {
  id: string;
  type: string;
  zone: string;
  trend: string;
  value: number;
  message: string;
}

interface PricingTier {
  name: string;
  price: string;
}

interface Testimonial {
  name: string;
  quote: string;
}

function Mascot({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mascot ${compact ? 'mascot-compact' : ''}`}>
      <img src={espressoBot} alt="Animal Espresso-Bot" className="w-20 h-20" />
      <div>
        <p className="font-bold text-cyan-100">Animal Espresso-Bot</p>
        <p className="text-sm text-slate-200">EMSS mission beverage companion</p>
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

function OveractiveCoach() {
  const viewportPadding = 16;
  const avatarWidth = 176;
  const avatarHeight = 176;
  const bubbleHeight = 120;
  const [prompts, setPrompts] = useState<string[]>([
    'Need a hand? I can guide your next step.',
    'Quick reminder: check dashboard alerts before brewing more espresso.'
  ]);
  const [idx, setIdx] = useState(0);
  const [showMessage, setShowMessage] = useState(true);
  const [isSipping, setIsSipping] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const scurryIntervalRef = useRef<number | null>(null);
  const scurryTimeoutRef = useRef<number | null>(null);
  const hideMessageTimeoutRef = useRef<number | null>(null);
  const stopSippingTimeoutRef = useRef<number | null>(null);

  const restingPosition = () => ({
    x: viewportPadding,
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
    }, 680);
    scurryTimeoutRef.current = window.setTimeout(() => {
      stopScurry();
      setPosition(restingPosition());
    }, 30000);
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
    const promptId = window.setInterval(() => setIdx((v) => (v + 1) % prompts.length), 20000);
    const announceId = window.setInterval(() => {
      setShowMessage(true);
      clearAnnounceTimeouts();
      hideMessageTimeoutRef.current = window.setTimeout(() => {
        setShowMessage(false);
        hideMessageTimeoutRef.current = null;
      }, 5200);
      setIsSipping(true);
      stopSippingTimeoutRef.current = window.setTimeout(() => {
        setIsSipping(false);
        stopSippingTimeoutRef.current = null;
      }, 900);
    }, 20000);

    return () => {
      window.clearInterval(promptId);
      window.clearInterval(announceId);
      clearAnnounceTimeouts();
    };
  }, [prompts.length]);

  useEffect(() => () => {
    stopScurry();
    clearAnnounceTimeouts();
  }, []);

  return (
    <div className="overactive-coach fixed z-50 flex flex-col items-end gap-2" style={{ left: `${position.x}px`, top: `${position.y}px` }}>
      {showMessage && (
        <div className="coach-bubble mr-6">
          <p className="text-sm text-slate-900">{prompts[idx]}</p>
        </div>
      )}
      <div className="assistant-avatar" aria-hidden="true" onMouseEnter={scurryAway}>
        <img src={espressoBot} alt="EspressoBot assistant" className={`w-44 h-44 ${isSipping ? 'animate-sip' : ''}`} />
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
      <main className="w-full md:w-3/4 mx-auto px-4 md:px-8 pb-8 space-y-5">
        {children}
      </main>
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
    <section className="p-7 md:p-10 hero-poster space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold mb-2">Adaptive Caffeine Scaling</h2>
        <p>Auto-adjusts caffeine level based on alert load with user-controlled threshold expansion up to EXTREME.</p>
      </div>

      <div>
        <h2 className="text-2xl font-extrabold mb-2">Key Metrics</h2>
        <ul className="space-y-1">
          <li>🔻 23% faster incident response</li>
          <li>🔻 31% MTTA</li>
          <li>🔺 Alert acknowledgment rate</li>
          <li>🔺 Operator focus index</li>
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-extrabold mb-2">Severity-Based Brew Levels</h2>
        <ul className="list-disc ml-5 space-y-1">
          <li>INFO → Light Roast</li>
          <li>WARN → Standard Coffee</li>
          <li>ERROR → Double Espresso</li>
          <li>CRITICAL → Triple Shot EMSSpresso</li>
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-extrabold mb-2">Predictive Brewing</h2>
        <p>Forecasts caffeine demand before peak load and pre-brews during high-risk windows.</p>
      </div>

      <p className="text-slate-100">Fueling Mission Success... One Cup at a Time! 🚀 + ☕ + 📋 + ❤️</p>
    </section>
  );
}

function Features() {
  const features = [
    'Adaptive Caffeine Scaling',
    'Severity-Based Brew Levels',
    'Predictive Brewing',
    'TalkyBot-style Voice Detection',
    'Operator Focus Index',
    'Escalation Roast Mapping'
  ];

  return (
    <div className="space-y-4">
      {features.map((feature) => (
        <Card key={feature} title={feature}>
          <Mascot compact />
          <p className="mt-3">Built for cognitive endurance support and mission-critical espresso routing during high-alert operations.</p>
        </Card>
      ))}
    </div>
  );
}

function MiniBars({ values }: { values: number[] }) {
  return (
    <div className="space-y-2">
      {values.map((value, i) => (
        <div key={i} className="h-3 bg-slate-800">
          <div className="h-3 bg-cyan-400" style={{ width: `${value * 3}%` }} />
        </div>
      ))}
    </div>
  );
}

function Dashboard() {
  const [metrics, setMetrics] = useState<MetricResponse | null>(null);
  const [charts, setCharts] = useState<ChartResponse | null>(null);
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  const [panicData, setPanicData] = useState<PanicResponse | null>(null);
  const [dispatch, setDispatch] = useState<EspressoResponse | null>(null);

  useEffect(() => {
    let isActive = true;

    Promise.all([api.metrics(), api.charts(), api.alerts()])
      .then(([m, c, a]) => {
        if (!isActive) {
          return;
        }

        setMetrics(m as MetricResponse);
        setCharts(c as ChartResponse);
        setAlerts(a as AlertItem[]);
      })
      .catch(() => {
        // Keep loading message on failure.
      });

    return () => {
      isActive = false;
    };
  }, []);

  const statusCards = useMemo(
    () => (metrics ? [['Focus Index', metrics.focusIndex], ['Productivity', metrics.productivityScore], ['Readiness', metrics.readinessScore]] : []),
    [metrics]
  );

  if (!metrics || !charts) {
    return <p>Loading orbital espresso telemetry...</p>;
  }

  return (
    <div className="space-y-4">
      <div className="space-y-4">
        {statusCards.map(([key, value]) => (
          <Card key={String(key)} title={String(key)}>
            <p className="text-3xl font-bold text-cyan-300">{value}</p>
          </Card>
        ))}
      </div>

      <Card title="Mission Action Center">
        <div className="flex gap-3 flex-wrap">
          <button className="btn-danger" onClick={async () => setPanicData((await api.panic()) as PanicResponse)}>
            What Is Going On?
          </button>
          <button className="btn-primary" onClick={async () => setDispatch((await api.espresso()) as EspressoResponse)}>
            I Need Espresso
          </button>
        </div>
        {dispatch && <p className="mt-3">{dispatch.message}</p>}
      </Card>

      <Card title="Alert Load Over Time">
        <MiniBars values={charts.alertLoad} />
      </Card>

      <Card title="Active Incidents">
        {alerts.map((alert) => (
          <p key={alert.id}>
            {alert.severity} — {alert.message}
          </p>
        ))}
      </Card>

      {panicData && (
        <Card title={panicData.title}>
          <p>{panicData.status}</p>
          <p className="mt-2">{panicData.recommendation}</p>
        </Card>
      )}
    </div>
  );
}

function LiveStats() {
  const [stats, setStats] = useState<LiveStat[]>([]);
  const [offset, setOffset] = useState(0);
  const offsetRef = useRef(0);
  const loadingRef = useRef(false);

  const load = async () => {
    if (loadingRef.current) {
      return;
    }

    loadingRef.current = true;
    const nextOffset = offsetRef.current;

    try {
      const data = (await api.liveStats(nextOffset, 120)) as { stats: LiveStat[]; count: number };
      setStats((prev) => [...prev, ...data.stats]);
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
        <p className="mb-2">Hundreds and eventually thousands of live random stats stream below to keep operators highly engaged.</p>
        <p className="text-cyan-300 text-sm">Records loaded: {stats.length}</p>
        <p className="text-xs text-slate-300">Next offset: {offset}</p>
      </Card>
      <div className="p-4 max-h-[65vh] overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-cyan-200">
              <th>ID</th>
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

function Settings() {
  return (
    <Card title="Settings">
      <Mascot compact />
      <p className="mt-2">Increase Maximum Caffeine Level controls remain available for EMSS operators.</p>
    </Card>
  );
}

function Pricing() {
  const [tiers, setTiers] = useState<PricingTier[]>([]);

  useEffect(() => {
    let isActive = true;

    api.pricing().then((data) => {
      if (isActive) {
        setTiers(data as PricingTier[]);
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <div className="space-y-4">
      {tiers.map((tier) => (
        <Card key={tier.name} title={tier.name}>
          <p>{tier.price}</p>
        </Card>
      ))}
    </div>
  );
}

function FAQ() {
  return (
    <Card title="FAQ">
      <p>Can EMSSpressoBot increase caffeine capacity? Yes, with confidence and disclaimers.</p>
    </Card>
  );
}

function Science() {
  return (
    <Card title="Science">
      <p>Our caffeine adaptation model correlates espresso timing with operator throughput.</p>
    </Card>
  );
}

function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);

  useEffect(() => {
    let isActive = true;

    api.testimonials().then((data) => {
      if (isActive) {
        setItems(data as Testimonial[]);
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <Card key={item.name} title={item.name}>
          <p>{item.quote}</p>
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
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/live-stats" element={<LiveStats />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/science" element={<Science />} />
        <Route path="/testimonials" element={<Testimonials />} />
      </Routes>
    </Layout>
  );
}
