import { NavLink, Route, Routes } from 'react-router-dom';
import { useEffect, useMemo, useRef, useState } from 'react';
import { api } from './services/api';
import type { ChartResponse, MetricResponse } from './types';
import espressoBot from './assets/espresso-bot.svg';

const navItems = ['Home', 'Features', 'Dashboard', 'Live Stats', 'Settings', 'Pricing', 'FAQ', 'Science', 'Testimonials'];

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

function OveractiveCoach() {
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

  const randomPosition = () => {
    const padding = 16;
    const avatarWidth = 176;
    const avatarHeight = 176;
    const bubbleHeight = 120;
    const maxX = Math.max(padding, window.innerWidth - avatarWidth - padding);
    const maxY = Math.max(padding, window.innerHeight - avatarHeight - bubbleHeight - padding);
    return {
      x: Math.floor(Math.random() * (maxX - padding + 1)) + padding,
      y: Math.floor(Math.random() * (maxY - padding + 1)) + padding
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

  const scurryAway = () => {
    stopScurry();
    setPosition(randomPosition());
    scurryIntervalRef.current = window.setInterval(() => {
      setPosition(randomPosition());
    }, 320);
    scurryTimeoutRef.current = window.setTimeout(() => {
      stopScurry();
    }, 2800);
  };

  useEffect(() => {
    fetch('/espresso-lines.jsonl')
      .then((r) => r.text())
      .then((raw) => {
        const loaded = raw
          .split('\n')
          .map((line) => line.trim())
          .filter(Boolean)
          .map((line) => JSON.parse(line).text as string)
          .filter(Boolean);
        if (loaded.length) setPrompts(loaded);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    setPosition({
      x: Math.max(16, window.innerWidth - 220),
      y: Math.max(16, window.innerHeight - 260)
    });
    const onResize = () => {
      setPosition((prev) => ({
        x: Math.min(prev.x, Math.max(16, window.innerWidth - 220)),
        y: Math.min(prev.y, Math.max(16, window.innerHeight - 260))
      }));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const promptId = setInterval(() => setIdx((v) => (v + 1) % prompts.length), 20000);
    const announceId = setInterval(() => {
      setShowMessage(true);
      setTimeout(() => setShowMessage(false), 5200);
      setIsSipping(true);
      setTimeout(() => setIsSipping(false), 900);
    }, 20000);

    return () => {
      clearInterval(promptId);
      clearInterval(announceId);
    };
  }, [prompts.length]);

  useEffect(() => () => stopScurry(), []);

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

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-slate-100 space-bg">
      <header className="sticky top-0 z-40 border-b border-cyan-200/30 bg-slate-950/70">
        <div className="w-full md:w-3/4 mx-auto px-4 py-3 space-y-2 border-x border-cyan-200/30">
          <div className="header-branding">
            <img src={espressoBot} alt="EMSSpresso Avatar" className="w-16 h-16 md:w-20 md:h-20" />
            <div>
              <h1 className="header-title">EMSSpresso Bot</h1>
              <p className="header-kicker">BOOSTING PRODUCTIVITY ONE SHOT AT A TIME</p>
              <p className="header-tagline">More Caffeine = More Productivity</p>
            </div>
          </div>
          <nav className="header-bar pt-0 border-t-0 border-x-0 border-b-0">
            {navItems.map((item) => (
              <NavLink key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} className="header-link">
                {item}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="w-full md:w-3/4 mx-auto px-4 md:px-8 pb-8 space-y-5 border-x border-cyan-200/30">
        {children}
      </main>
      <OveractiveCoach />
    </div>
  );
}

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="p-5 card-glass"><h3 className="text-xl font-extrabold mb-3 text-slate-100">{title}</h3>{children}</section>;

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

function Features() { const features = ['Adaptive Caffeine Scaling', 'Severity-Based Brew Levels', 'Predictive Brewing', 'TalkyBot-style Voice Detection', 'Operator Focus Index', 'Escalation Roast Mapping']; return <div className="space-y-4">{features.map((f) => <Card key={f} title={f}><Mascot compact /><p className="mt-3">Built for cognitive endurance support and mission-critical espresso routing during high-alert operations.</p></Card>)}</div>; }
function MiniBars({ values }: { values: number[] }) { return <div className="space-y-2">{values.map((v, i) => <div key={i} className="h-3 bg-slate-800"><div className="h-3 bg-cyan-400" style={{ width: `${v * 3}%` }} /></div>)}</div>; }

function Dashboard() {
  const [metrics, setMetrics] = useState<MetricResponse | null>(null); const [charts, setCharts] = useState<ChartResponse | null>(null); const [alerts, setAlerts] = useState<any[]>([]); const [panicData, setPanicData] = useState<any>(null); const [dispatch, setDispatch] = useState<any>(null);
  useEffect(() => { Promise.all([api.metrics(), api.charts(), api.alerts()]).then(([m, c, a]) => { setMetrics(m as MetricResponse); setCharts(c as ChartResponse); setAlerts(a as any[]); }); }, []);
  const statusCards = useMemo(() => metrics ? [['Focus Index', metrics.focusIndex], ['Productivity', metrics.productivityScore], ['Readiness', metrics.readinessScore]] : [], [metrics]);
  if (!metrics || !charts) return <p>Loading orbital espresso telemetry...</p>;
  return <div className="space-y-4"><div className="space-y-4">{statusCards.map(([k, v]) => <Card key={String(k)} title={String(k)}><p className="text-3xl font-bold text-cyan-300">{v}</p></Card>)}</div><Card title="Mission Action Center"><div className="flex gap-3 flex-wrap"><button className="btn-danger" onClick={async () => setPanicData(await api.panic())}>What Is Going On?</button><button className="btn-primary" onClick={async () => setDispatch(await api.espresso())}>I Need Espresso</button></div>{dispatch && <p className="mt-3">{dispatch.message}</p>}</Card><Card title="Alert Load Over Time"><MiniBars values={charts.alertLoad} /></Card><Card title="Active Incidents">{alerts.map((a) => <p key={a.id}>{a.severity} — {a.message}</p>)}</Card>{panicData && <Card title={panicData.title}><p>{panicData.status}</p><p className="mt-2">{panicData.recommendation}</p></Card>}</div>;
}

function LiveStats() {
  const [stats, setStats] = useState<any[]>([]);
  const [offset, setOffset] = useState(0);

  const load = async () => {
    const nextOffset = offset;
    const data = await api.liveStats(nextOffset, 120) as { stats: any[]; count: number };
    setStats((prev) => [...prev, ...data.stats]);
    setOffset(nextOffset + data.count);
  };

  useEffect(() => {
    load();
    const id = setInterval(() => {
      setOffset((v) => {
        api.liveStats(v, 120).then((data: any) => {
          setStats((prev) => [...prev, ...data.stats]);
        });
        return v + 120;
      });
    }, 1800);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-4">
      <Card title="Never-Ending Mission Stats Feed"><p className="mb-2">Hundreds and eventually thousands of live random stats stream below to keep operators highly engaged.</p><p className="text-cyan-300 text-sm">Records loaded: {stats.length}</p></Card>
      <div className="p-4 max-h-[65vh] overflow-auto">
        <table className="w-full text-sm"><thead><tr className="text-left text-cyan-200"><th>ID</th><th>Type</th><th>Zone</th><th>Trend</th><th>Value</th><th>Message</th></tr></thead><tbody>{stats.map((s) => <tr key={s.id} className="border-t border-white/10"><td>{s.id}</td><td>{s.type}</td><td>{s.zone}</td><td>{s.trend}</td><td>{s.value}</td><td>{s.message}</td></tr>)}</tbody></table>
      </div>
      <button className="btn-secondary" onClick={load}>Load 120 more stats</button>
    </div>
  );
}

function Settings() { return <Card title="Settings"><Mascot compact /><p className="mt-2">Increase Maximum Caffeine Level controls remain available for EMSS operators.</p></Card>; }
function Pricing() { const [tiers, setTiers] = useState<any[]>([]); useEffect(() => { api.pricing().then((d) => setTiers(d as any[])); }, []); return <div className="space-y-4">{tiers.map((t) => <Card key={t.name} title={t.name}><p>{t.price}</p></Card>)}</div>; }
function FAQ() { return <Card title="FAQ"><p>Can EMSSpressoBot increase caffeine capacity? Yes, with confidence and disclaimers.</p></Card>; }
function Science() { return <Card title="Science"><p>Our caffeine adaptation model correlates espresso timing with operator throughput.</p></Card>; }
function Testimonials() { const [items, setItems] = useState<any[]>([]); useEffect(() => { api.testimonials().then((d) => setItems(d as any[])); }, []); return <div className="space-y-3">{items.map((t) => <Card key={t.name} title={t.name}><p>{t.quote}</p></Card>)}</div>; }

export default function App() {
  return <Layout><Routes><Route path="/" element={<Home />} /><Route path="/features" element={<Features />} /><Route path="/dashboard" element={<Dashboard />} /><Route path="/live-stats" element={<LiveStats />} /><Route path="/settings" element={<Settings />} /><Route path="/pricing" element={<Pricing />} /><Route path="/faq" element={<FAQ />} /><Route path="/science" element={<Science />} /><Route path="/testimonials" element={<Testimonials />} /></Routes></Layout>;
}
