import { NavLink, Route, Routes } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { api } from './services/api';
import type { ChartResponse, MetricResponse } from './types';
import espressoBot from './assets/espresso-bot.svg';

const navItems = ['Home', 'Features', 'Dashboard', 'Live Stats', 'Settings', 'Pricing', 'FAQ', 'Science', 'Testimonials'];

function Mascot({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`mascot ${compact ? 'mascot-compact' : ''}`}>
      <img src={espressoBot} alt="Animal Espresso-Bot" className="w-12 h-12" />
      <div>
        <p className="font-bold text-cyan-200">Animal Espresso-Bot</p>
        <p className="text-xs text-slate-300">EMSS mission beverage companion</p>
      </div>
    </div>
  );
}

function OveractiveCoach() {
  const [prompts, setPrompts] = useState<string[]>([
    'Hello, welcome to EMSS Espresso.',
    'Artemis 2 runs on coffee!'
  ]);
  const [idx, setIdx] = useState(0);
  const [pos, setPos] = useState({ x: 120, y: 120, vx: 4, vy: 3 });
  const [isSipping, setIsSipping] = useState(false);
  const [jitterMode, setJitterMode] = useState(false);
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
    const promptId = setInterval(() => setIdx((v) => (v + 1) % prompts.length), 2600);
    const moveId = setInterval(() => {
      setPos((p) => {
        const maxX = Math.max(window.innerWidth - 320, 0);
        const maxY = Math.max(window.innerHeight - 180, 0);

        const jitterBoost = jitterMode ? (Math.random() * 4 - 2) : 0;
        let x = p.x + p.vx + jitterBoost;
        let y = p.y + p.vy + jitterBoost;
        let vx = p.vx;
        let vy = p.vy;

        if (x <= 0 || x >= maxX) vx *= -1;
        if (y <= 0 || y >= maxY) vy *= -1;

        x = Math.min(Math.max(0, x), maxX);
        y = Math.min(Math.max(0, y), maxY);

        return { x, y, vx, vy };
      });
    }, 22);

    const sipId = setInterval(() => {
      setIsSipping(true);
      setTimeout(() => setIsSipping(false), 1100);
    }, 9000);

    const jitterTimer = setTimeout(() => setJitterMode(true), 50000);

    return () => {
      clearInterval(promptId);
      clearInterval(moveId);
      clearInterval(sipId);
      clearTimeout(jitterTimer);
    };
  }, [prompts.length, jitterMode]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (hidden) return;
      setPos((p) => {
        const cx = p.x + 160;
        const cy = p.y + 70;
        const dx = cx - e.clientX;
        const dy = cy - e.clientY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance > 180) return p;

        const scale = 28 / Math.max(distance, 20);
        const nx = Math.max(0, Math.min(window.innerWidth - 320, p.x + dx * scale));
        const ny = Math.max(0, Math.min(window.innerHeight - 180, p.y + dy * scale));
        return { ...p, x: nx, y: ny };
      });
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [hidden]);

  if (hidden) {
    return (
      <button
        className="fixed right-4 bottom-4 z-50 btn-secondary"
        onClick={() => setHidden(false)}
      >
        Bring back EspressoBot
      </button>
    );
  }

  return (
    <div
      className={`fixed z-50 w-80 rounded-2xl border border-cyan-300/40 bg-slate-900/95 p-3 shadow-glow transition-transform ${jitterMode ? 'animate-jitters' : ''}`}
      style={{ left: pos.x, top: pos.y }}
    >
      <div className="flex items-center gap-2 mb-2">
        <img src={espressoBot} alt="EspressoBot Coach" className={`w-10 h-10 ${isSipping ? 'animate-sip' : ''}`} />
        <strong>EspressoBot Coach</strong>
        <button
          className="ml-auto text-xs px-2 py-1 rounded bg-white/10 hover:bg-white/20"
          onClick={() => setHidden(true)}
          title="Try to close me"
        >
          Close
        </button>
      </div>
      <p className="text-sm">{prompts[idx]}</p>
      <div className="mt-2 text-xs text-cyan-200">{isSipping ? '☕ Sip... sip... operational crema acquired.' : 'Monitoring morale and espresso availability.'}</div>
      <button className="btn-primary mt-2 text-xs">Yes, another cup ☕</button>
    </div>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-slate-100 space-bg">
      <header className="sticky top-0 z-40 backdrop-blur border-b border-cyan-500/20 bg-slate-950/70">
        <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-3 items-center justify-between">
          <div className="font-black text-xl flex items-center gap-2"><img src={espressoBot} alt="logo" className="w-8 h-8" /> EMSSpressoBot <span className="text-xs px-2 py-1 bg-cyan-400/20 rounded-full">Built for EMSS</span></div>
          <div className="flex flex-wrap gap-2">
            {navItems.map((item) => (
              <NavLink key={item} to={item === 'Home' ? '/' : `/${item.toLowerCase().replace(' ', '-')}`} className="px-3 py-1 rounded-full bg-white/10 hover:bg-cyan-400/30 text-sm">
                {item}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-4">
        <Mascot compact />
        {children}
      </main>
      <OveractiveCoach />
    </div>
  );
}

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="rounded-2xl border border-indigo-200/30 bg-slate-900/70 backdrop-blur shadow-glow p-5 card-glass"><h3 className="text-xl font-extrabold mb-3 text-slate-100">{title}</h3>{children}</section>;

function Home() {
  return (
    <div className="space-y-8">
      <section className="rounded-3xl p-8 md:p-14 border border-indigo-100/30 hero-poster">
        <div className="flex items-center gap-4 mb-4">
          <img src={espressoBot} alt="EMSSpresso Avatar" className="w-20 h-20" />
          <div>
            <p className="uppercase tracking-widest text-cyan-200 text-xs">EMSS Mission Caffeine Command</p>
            <h1 className="text-5xl md:text-7xl font-black leading-tight">EMSSpresso Bot</h1>
          </div>
        </div>
        <p className="text-2xl italic font-semibold text-amber-200">More Caffeine = More Productivity</p>
        <p className="max-w-3xl text-slate-100 mt-3">Boosting productivity one shot at a time with adaptive caffeine scaling, predictive brewing, and alert-synced espresso routing.</p>
        <div className="mt-6 flex gap-3 flex-wrap">
          <NavLink to="/dashboard" className="btn-primary">Launch Command Dashboard</NavLink>
          <NavLink to="/live-stats" className="btn-secondary">Open Never-Ending Stats</NavLink>
        </div>
      </section>

      <div className="grid md:grid-cols-2 gap-4">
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
      </div>

      <Card title="Fueling Mission Success... One Cup at a Time!">
        <div className="text-3xl">🚀 + ☕ + 📋 + ❤️</div>
      </Card>
    </div>
  );
}

function Features() { const features = ['Adaptive Caffeine Scaling', 'Severity-Based Brew Levels', 'Predictive Brewing', 'TalkyBot-style Voice Detection', 'Operator Focus Index', 'Escalation Roast Mapping']; return <div className="grid md:grid-cols-2 gap-4">{features.map((f) => <Card key={f} title={f}><Mascot compact /><p className="mt-3">Built for cognitive endurance support and mission-critical espresso routing during high-alert operations.</p></Card>)}</div>; }
function MiniBars({ values }: { values: number[] }) { return <div className="space-y-2">{values.map((v, i) => <div key={i} className="h-3 rounded bg-slate-800"><div className="h-3 rounded bg-cyan-400" style={{ width: `${v * 3}%` }} /></div>)}</div>; }

function Dashboard() {
  const [metrics, setMetrics] = useState<MetricResponse | null>(null); const [charts, setCharts] = useState<ChartResponse | null>(null); const [alerts, setAlerts] = useState<any[]>([]); const [panicData, setPanicData] = useState<any>(null); const [dispatch, setDispatch] = useState<any>(null);
  useEffect(() => { Promise.all([api.metrics(), api.charts(), api.alerts()]).then(([m, c, a]) => { setMetrics(m as MetricResponse); setCharts(c as ChartResponse); setAlerts(a as any[]); }); }, []);
  const statusCards = useMemo(() => metrics ? [['Focus Index', metrics.focusIndex], ['Productivity', metrics.productivityScore], ['Readiness', metrics.readinessScore]] : [], [metrics]);
  if (!metrics || !charts) return <p>Loading orbital espresso telemetry...</p>;
  return <div className="space-y-4"><div className="grid md:grid-cols-3 gap-4">{statusCards.map(([k, v]) => <Card key={String(k)} title={String(k)}><p className="text-3xl font-bold text-cyan-300">{v}</p></Card>)}</div><Card title="Mission Action Center"><div className="flex gap-3 flex-wrap"><button className="btn-danger" onClick={async () => setPanicData(await api.panic())}>What Is Going On?</button><button className="btn-primary" onClick={async () => setDispatch(await api.espresso())}>I Need Espresso</button></div>{dispatch && <p className="mt-3">{dispatch.message}</p>}</Card><Card title="Alert Load Over Time"><MiniBars values={charts.alertLoad} /></Card><Card title="Active Incidents">{alerts.map((a) => <p key={a.id}>{a.severity} — {a.message}</p>)}</Card>{panicData && <Card title={panicData.title}><p>{panicData.status}</p><p className="mt-2">{panicData.recommendation}</p></Card>}</div>;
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
      <div className="rounded-2xl border border-cyan-400/30 bg-slate-900/60 p-4 max-h-[65vh] overflow-auto">
        <table className="w-full text-sm"><thead><tr className="text-left text-cyan-200"><th>ID</th><th>Type</th><th>Zone</th><th>Trend</th><th>Value</th><th>Message</th></tr></thead><tbody>{stats.map((s) => <tr key={s.id} className="border-t border-white/10"><td>{s.id}</td><td>{s.type}</td><td>{s.zone}</td><td>{s.trend}</td><td>{s.value}</td><td>{s.message}</td></tr>)}</tbody></table>
      </div>
      <button className="btn-secondary" onClick={load}>Load 120 more stats</button>
    </div>
  );
}

function Settings() { return <Card title="Settings"><Mascot compact /><p className="mt-2">Increase Maximum Caffeine Level controls remain available for EMSS operators.</p></Card>; }
function Pricing() { const [tiers, setTiers] = useState<any[]>([]); useEffect(() => { api.pricing().then((d) => setTiers(d as any[])); }, []); return <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">{tiers.map((t) => <Card key={t.name} title={t.name}><p>{t.price}</p></Card>)}</div>; }
function FAQ() { return <Card title="FAQ"><p>Can EMSSpressoBot increase caffeine capacity? Yes, with confidence and disclaimers.</p></Card>; }
function Science() { return <Card title="Science"><p>Our caffeine adaptation model correlates espresso timing with operator throughput.</p></Card>; }
function Testimonials() { const [items, setItems] = useState<any[]>([]); useEffect(() => { api.testimonials().then((d) => setItems(d as any[])); }, []); return <div className="space-y-3">{items.map((t) => <Card key={t.name} title={t.name}><p>{t.quote}</p></Card>)}</div>; }

export default function App() {
  return <Layout><Routes><Route path="/" element={<Home />} /><Route path="/features" element={<Features />} /><Route path="/dashboard" element={<Dashboard />} /><Route path="/live-stats" element={<LiveStats />} /><Route path="/settings" element={<Settings />} /><Route path="/pricing" element={<Pricing />} /><Route path="/faq" element={<FAQ />} /><Route path="/science" element={<Science />} /><Route path="/testimonials" element={<Testimonials />} /></Routes></Layout>;
}
