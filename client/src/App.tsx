import { NavLink, Route, Routes } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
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
  const [hidden, setHidden] = useState(false);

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

  if (hidden) {
    return (
      <button
        className="fixed right-4 bottom-4 z-50 btn-secondary"
        onClick={() => setHidden(false)}
      >
        Show Assistant
      </button>
    );
  }

  return (
    <div className="fixed z-50 right-3 bottom-2 flex flex-col items-end gap-2 pointer-events-none">
      {showMessage && (
        <div className="coach-bubble pointer-events-auto mr-6">
          <p className="text-sm text-slate-900">{prompts[idx]}</p>
        </div>
      )}
      <button
        className="pointer-events-auto assistant-avatar"
        onClick={() => setHidden(true)}
        title="Hide assistant"
      >
        <img src={espressoBot} alt="EspressoBot assistant" className={`w-44 h-44 ${isSipping ? 'animate-sip' : ''}`} />
      </button>
    </div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-slate-100 space-bg">
      <header className="sticky top-0 z-40 border-b border-cyan-200/30 bg-slate-950/70">
        <nav className="w-full md:w-3/4 mx-auto px-4 py-3 flex items-center justify-between">
          <div className="font-black text-2xl flex items-center gap-2"><img src={espressoBot} alt="logo" className="w-10 h-10" /> emsspressobot</div>
        </nav>
      </header>
      <main className="w-full md:w-3/4 mx-auto p-4 md:p-8 space-y-5">
        {children}
      </main>
      <OveractiveCoach />
    </div>
  );
}

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="border border-indigo-100/30 bg-slate-900/55 p-5 card-glass"><h3 className="text-xl font-extrabold mb-3 text-slate-100">{title}</h3>{children}</section>;

function Home() {
  return (
    <div className="space-y-5">
      <section className="p-7 md:p-10 border border-indigo-100/30 hero-poster">
        <div className="flex items-center gap-4 mb-4">
          <img src={espressoBot} alt="EMSSpresso Avatar" className="w-24 h-24" />
          <div>
            <h1 className="text-5xl md:text-6xl font-black leading-tight">EMSSpresso Bot</h1>
            <p className="uppercase tracking-widest text-cyan-100 text-xs mt-2">Boosting productivity one shot at a time</p>
          </div>
        </div>
        <div className="header-bar mt-4">
          {navItems.map((item) => (
            <NavLink key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} className="header-link">
              {item}
            </NavLink>
          ))}
        </div>
        <p className="text-2xl italic font-semibold text-amber-100 mt-5">More Caffeine = More Productivity</p>
        <p className="text-slate-100 mt-3">Boosting productivity one shot at a time with adaptive caffeine scaling, predictive brewing, and alert-synced espresso routing.</p>
      </section>

      <Card title="Adaptive Caffeine Scaling">
        <ul className="list-disc ml-5 space-y-1">
          <li>Auto-adjusts caffeine level based on alert load.</li>
          <li>User controlled threshold expansion up to EXTREME.</li>
        </ul>
      </Card>

      <Card title="Key Metrics">
        <ul className="space-y-1">
          <li>🔻 23% faster incident response</li>
          <li>🔻 31% MTTA</li>
          <li>🔺 Alert acknowledgment rate</li>
          <li>🔺 Operator focus index</li>
        </ul>
      </Card>

      <Card title="Severity-Based Brew Levels">
        <ul className="list-disc ml-5 space-y-1">
          <li>INFO → Light Roast</li>
          <li>WARN → Standard Coffee</li>
          <li>ERROR → Double Espresso</li>
          <li>CRITICAL → Triple Shot EMSSpresso</li>
        </ul>
      </Card>

      <Card title="Predictive Brewing">
        <ul className="list-disc ml-5 space-y-1">
          <li>Forecasts caffeine demand before peak load.</li>
          <li>Pre-brews during high-risk windows.</li>
        </ul>
      </Card>

      <Card title="Fueling Mission Success... One Cup at a Time!">
        <div className="text-3xl">🚀 + ☕ + 📋 + ❤️</div>
      </Card>
    </div>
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
      <div className="border border-cyan-400/30 bg-slate-900/60 p-4 max-h-[65vh] overflow-auto">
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
