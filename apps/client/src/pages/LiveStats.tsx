import { useEffect, useRef, useState } from 'react';
import { Card } from '../components/Card';
import { useBlip } from '../hooks/useBlip';
import { buildRandomStat } from '../services/simulator';
import type { LiveStat } from '../types';
import { formatStatTimestamp } from '../utils';

const INITIAL_STAT_COUNT = 20;

export function LiveStats() {
  const [stats, setStats] = useState<LiveStat[]>([]);
  const nextIndexRef = useRef(0);
  const feedRef = useRef<HTMLDivElement | null>(null);
  const playBlip = useBlip();

  useEffect(() => {
    let isActive = true;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const appendGeneratedStat = () => {
      const nextStat = buildRandomStat(nextIndexRef.current);
      nextIndexRef.current += 1;
      setStats((prev) => [...prev, nextStat]);
      playBlip();
    };

    const schedule = () => {
      const delay = 5000 + Math.floor(Math.random() * 5001);
      timeoutId = setTimeout(() => {
        if (!isActive) {
          return;
        }
        appendGeneratedStat();
        if (isActive) {
          schedule();
        }
      }, delay);
    };

    const initialStats = Array.from({ length: INITIAL_STAT_COUNT }, () => {
      const stat = buildRandomStat(nextIndexRef.current);
      nextIndexRef.current += 1;
      return stat;
    });

    if (isActive) {
      setStats(initialStats);
      if (initialStats.length > 0) {
        playBlip();
      }
      schedule();
    }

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
      <Card title="Live EMSSpresso Feed" />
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
