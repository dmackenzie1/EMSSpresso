import { Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { LiveStats } from './pages/LiveStats';
import { Pricing } from './pages/Pricing';
import { Science } from './pages/Science';
import { AddEmsspressobot } from './pages/AddEmsspressobot';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Home />} />
        <Route path="/live-stats" element={<LiveStats />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/science" element={<Science />} />
        <Route path="/add-emsspressobot" element={<AddEmsspressobot />} />
      </Routes>
    </Layout>
  );
}
